"""
Think9 Pulse - POC dashboard.

Run with:  streamlit run src/app.py   (from the think9-pulse/ root)

Demonstrates the full cascade on synthetic data: sentiment -> category ->
severity -> anomaly/spike detection -> routed alert feed, filterable across
brands - the "one pane of glass" a central Think9 ops/product team would use.
"""

import streamlit as st
import pandas as pd
import sys, os

sys.path.append(os.path.dirname(__file__))
from pipeline import run_full_pipeline

st.set_page_config(page_title="Think9 Pulse", layout="wide")

st.title("🩺 Think9 Pulse — Cross-Brand Feedback & Quality Hub (POC)")
st.caption(
    "Synthetic demo data across 5 sample Think9-style brands. "
    "Pipeline: sentiment → category → severity → anomaly detection → routed alerts."
)


@st.cache_data
def load():
    df, spikes, alerts = run_full_pipeline()
    return df, spikes, alerts


df, spikes, alerts = load()

brands = ["All brands"] + sorted(df["brand"].unique().tolist())
col1, col2, col3 = st.columns([1, 1, 2])
with col1:
    brand_pick = st.selectbox("Brand", brands)
with col2:
    sev_pick = st.multiselect("Severity", ["critical", "high", "medium", "low"],
                               default=["critical", "high"])

view = df if brand_pick == "All brands" else df[df["brand"] == brand_pick]

m1, m2, m3, m4 = st.columns(4)
m1.metric("Total feedback items", len(view))
m2.metric("Critical (safety) reports", int((view["severity"] == "critical").sum()))
m3.metric("Avg sentiment", f"{view['sentiment'].mean():.2f}")
m4.metric("Active spikes flagged", int(spikes[spikes["is_spike"] &
          ((spikes["brand"] == brand_pick) if brand_pick != "All brands" else True)].shape[0]))

st.divider()

left, right = st.columns([3, 2])

with left:
    st.subheader("🚨 Live Alert Feed (severity-routed)")
    a_view = alerts if brand_pick == "All brands" else alerts[alerts["brand"] == brand_pick]
    st.caption("`CRITICAL_REPORT` = single safety-flagged item, held for human confirmation. "
               "`VOLUME_SPIKE` = anomaly-detected rise in a brand/category, auto-ticketed for the brand+product team.")
    st.dataframe(a_view, use_container_width=True, height=380)

with right:
    st.subheader("📊 Volume by category")
    cat_counts = view["category"].value_counts()
    st.bar_chart(cat_counts)

    st.subheader("📈 Daily complaint volume (this brand)")
    if brand_pick != "All brands":
        daily = view.groupby("date").size()
        st.line_chart(daily)
    else:
        st.info("Pick a single brand to see its daily trend line.")

st.divider()
st.subheader("🔎 Raw scored feedback (filtered)")
sev_view = view[view["severity"].isin(sev_pick)] if sev_pick else view
st.dataframe(
    sev_view[["date", "brand", "source", "rating", "category", "severity", "sentiment", "text"]]
    .sort_values("date", ascending=False),
    use_container_width=True, height=350,
)
