"""
Think9 Pulse - cascaded feedback intelligence pipeline.

Stage 1  Sentiment scoring          (VADER, handles code-mixed EN/HI reasonably)
Stage 2  Multi-label categorization (keyword-rule classifier - zero-cost stand-in
                                      for a fine-tuned/LLM classifier in production)
Stage 3  Severity / urgency scoring (safety-keyword rules + sentiment + rating)
Stage 4  Anomaly / spike detection  (IsolationForest over daily brand x category
                                      volume - flags emerging issues, not just
                                      loud individual complaints)
Stage 5  Alert routing              (severity -> channel, with a human-in-the-loop
                                      gate before anything critical is externally
                                      escalated)

This mirrors the cascade used in Vajra AI (Isolation Forest -> classifier ->
risk engine), swapped from security telemetry to consumer feedback text.
"""

import pandas as pd
import numpy as np
import pathlib
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
from sklearn.ensemble import IsolationForest

DATA_DIR = pathlib.Path(__file__).resolve().parent.parent / "data"
DATA_DIR.mkdir(exist_ok=True)

analyzer = SentimentIntensityAnalyzer()

# --- Stage 2: category keyword rules ---------------------------------------
CATEGORY_KEYWORDS = {
    "safety_urgent": ["rash", "burn", "peel", "mould", "mold", "choking",
                       "allergic", "medical attention", "contaminat", "hazard"],
    "packaging_failure": ["seal", "leak", "cap", "crushed", "broken", "pump",
                           "dispenser", "jammed", "box damage"],
    "quality_defect": ["texture", "separated", "inconsistent", "quality control",
                        "watery", "formula changed", "half empty", "batch"],
    "delivery": ["delivery", "late", "tracking", "wrong item", "refund",
                 "return", "delivered", "delay"],
    "pricing": ["price", "expensive", "subscription", "renewed", "cheaper", "cost"],
    "customer_service": ["support", "agent", "chatbot", "ticket", "reply",
                          "response", "customer service"],
    "feature_request": ["would love", "please launch", "can you add",
                         "travel-size", "travel size", "unscented", "autopay"],
    "positive_praise": ["love", "amazing", "recommend", "repurchasing",
                         "improved", "kamaal", "great value", "thank you"],
}

SAFETY_KEYWORDS = CATEGORY_KEYWORDS["safety_urgent"]


def categorize(text: str) -> str:
    t = text.lower()
    for cat, kws in CATEGORY_KEYWORDS.items():
        if any(kw in t for kw in kws):
            return cat
    return "uncategorized"


def score_sentiment(text: str) -> float:
    return analyzer.polarity_scores(text)["compound"]  # -1 .. +1


def score_severity(row) -> str:
    """Rule-based severity: critical > high > medium > low."""
    text = row["text"].lower()
    if any(kw in text for kw in SAFETY_KEYWORDS):
        return "critical"
    if row["category"] in ("packaging_failure", "quality_defect") and row["rating"] <= 2:
        return "high"
    if row["sentiment"] < -0.3:
        return "medium"
    return "low"


def run_stage1_3(df: pd.DataFrame) -> pd.DataFrame:
    df = df.copy()
    df["sentiment"] = df["text"].apply(score_sentiment)
    df["category"] = df["text"].apply(categorize)
    df["severity"] = df.apply(score_severity, axis=1)
    return df


def stage4_anomaly_detection(df: pd.DataFrame) -> pd.DataFrame:
    """
    Flags brand x category x day cells whose volume is anomalous relative to
    that brand-category's own recent history - an early warning signal,
    distinct from (and faster than) a human noticing a raw complaint count.
    """
    daily = (df.groupby(["brand", "category", "date"])
               .size().reset_index(name="count"))

    flagged_frames = []
    for (brand, category), grp in daily.groupby(["brand", "category"]):
        grp = grp.sort_values("date").reset_index(drop=True)
        if len(grp) < 8:  # not enough history to model
            grp["is_spike"] = False
            flagged_frames.append(grp)
            continue

        X = grp[["count"]].values
        model = IsolationForest(contamination=0.15, random_state=42)
        preds = model.fit_predict(X)
        # IsolationForest: -1 = anomaly. Only flag anomalies that are spikes
        # (above the group's own mean), not unusually quiet days.
        grp["is_spike"] = (preds == -1) & (grp["count"] > grp["count"].mean())
        flagged_frames.append(grp)

    return pd.concat(flagged_frames, ignore_index=True)


def stage5_route_alerts(df: pd.DataFrame, spikes: pd.DataFrame) -> pd.DataFrame:
    """
    Produces the alert feed a brand/product team would actually see.
    Routing logic (human-in-the-loop gate on 'critical'):
      - critical individual report -> immediate Slack/email, HELD for human
        confirmation before any external action (recall, PR, etc.)
      - spike detected (category trending up for a brand)  -> Slack digest to
        brand + product team, auto-created ticket
      - everything else -> rolled into the weekly digest only
    """
    alerts = []

    for _, row in df[df["severity"] == "critical"].iterrows():
        alerts.append({
            "type": "CRITICAL_REPORT", "brand": row["brand"], "date": row["date"],
            "category": row["category"],
            "detail": row["text"][:90],
            "channel": "Slack #brand-safety + Email (product owner)",
            "human_in_loop": "YES - held for analyst confirmation before external escalation",
        })

    spike_rows = spikes[spikes["is_spike"]]
    for _, row in spike_rows.iterrows():
        alerts.append({
            "type": "VOLUME_SPIKE", "brand": row["brand"], "date": row["date"],
            "category": row["category"],
            "detail": f"{row['count']} reports vs normal baseline for this brand/category",
            "channel": "Slack digest (brand + product team) + auto Jira ticket",
            "human_in_loop": "Reviewed in next daily standup before root-cause is closed",
        })

    return pd.DataFrame(alerts).sort_values("date", ascending=False) if alerts else pd.DataFrame(alerts)


def run_full_pipeline():
    df = pd.read_csv(DATA_DIR / "feedback_raw.csv")
    df = run_stage1_3(df)
    spikes = stage4_anomaly_detection(df)
    alerts = stage5_route_alerts(df, spikes)

    df.to_csv(DATA_DIR / "feedback_scored.csv", index=False)
    spikes.to_csv(DATA_DIR / "spikes.csv", index=False)
    alerts.to_csv(DATA_DIR / "alerts.csv", index=False)

    # quick accuracy check of the zero-cost keyword classifier against the
    # synthetic ground-truth label, just so the pitch doesn't overclaim
    acc = (df["category"] == df["true_category"]).mean()
    print(f"Rows processed: {len(df)}")
    print(f"Keyword-classifier accuracy vs ground truth: {acc:.1%} "
          f"(production version would use a fine-tuned/LLM classifier)")
    print(f"Spikes flagged: {int(spikes['is_spike'].sum())}")
    print(f"Alerts generated: {len(alerts)}")
    if len(alerts):
        print(alerts["type"].value_counts().to_string())
    return df, spikes, alerts


if __name__ == "__main__":
    run_full_pipeline()
