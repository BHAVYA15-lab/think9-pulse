"""
Think9 Pulse - synthetic multi-brand customer feedback generator.

Simulates ~35 days of reviews/support-chat text across 5 Think9-style D2C
brands (skincare, snack food, wellness supplement, home fragrance, baby
care) so the pipeline can be demoed without any real brand data.

A deliberate "spike" is injected into one brand/category near the end of
the window (a packaging-seal defect on the Baby Care brand) so the
anomaly-detection stage in pipeline.py has something real to catch.
"""

import random
import datetime as dt
import pathlib
import pandas as pd

random.seed(42)

DATA_DIR = pathlib.Path(__file__).resolve().parent.parent / "data"
DATA_DIR.mkdir(exist_ok=True)

BRANDS = ["GlowRoot (Skincare)", "MunchWaale (Snacks)", "Vitalis (Wellness)",
          "Aroura (Home Fragrance)", "LittleNest (Baby Care)"]

SOURCES = ["App Store", "Play Store", "Amazon", "Flipkart", "Support Chat",
           "Instagram Comments", "WhatsApp Business"]

# Each template is tagged with its true category + a base sentiment/severity,
# so we can both generate realistic mixed Hindi-English text AND score our
# pipeline's accuracy against ground truth later.
TEMPLATES = {
    "quality_defect": [
        "Product texture is inconsistent, ek batch achha tha but this one is watery",
        "The cream separated in the bottle, feels like a manufacturing issue",
        "Packet mein product half empty tha, quality control fail lag raha hai",
        "Not the same quality as before, seems like formula changed silently",
    ],
    "packaging_failure": [
        "Seal was already broken when it arrived, product may be contaminated",
        "Bottle cap doesn't close properly, leaking in my bag every time",
        "Outer box crushed completely, product bhi damage ho gaya",
        "Pump dispenser is jammed out of the box, unusable",
    ],
    "delivery": [
        "Order 9 din late aaya, tracking bhi update nahi ho raha tha",
        "Wrong item delivered, ordered the 200ml got the 50ml",
        "Delivery boy left it outside without any notice, package got wet",
        "Still waiting for my refund after return, 2 weeks ho gaye",
    ],
    "pricing": [
        "Price bahut zyada laga compared to the quantity you get",
        "Saw the same product cheaper on your own website vs marketplace",
        "Subscription auto-renewed at a higher price without clear notice",
    ],
    "customer_service": [
        "Support team ne 3 din tak reply nahi kiya, very disappointing",
        "Chatbot kept looping, never connected to a real agent",
        "Asked for exchange, they closed the ticket without resolving",
    ],
    "safety_urgent": [
        "My daughter broke out in a rash within an hour of using this, please advise urgently",
        "Found what looks like mould inside the sealed pouch, worried about food safety",
        "Skin started burning and peeling after use, needed medical attention",
        "Choking hazard - small cap piece came loose from the bottle, please recall check",
    ],
    "positive_praise": [
        "Absolutely love this, repurchasing already, best in the category",
        "Fast delivery and the product khud bhi kamaal ka hai, highly recommend",
        "My skin has genuinely improved in 2 weeks, thank you Think9!",
        "Great value for money, will gift this to my whole family",
    ],
    "feature_request": [
        "Would love a travel-size version of this for my gym bag",
        "Please launch an unscented variant, some of us are sensitive to fragrance",
        "Can you add UPI autopay for subscriptions, card keeps failing",
    ],
}

CATEGORY_WEIGHTS_DEFAULT = {
    "quality_defect": 0.14, "packaging_failure": 0.10, "delivery": 0.16,
    "pricing": 0.08, "customer_service": 0.10, "safety_urgent": 0.02,
    "positive_praise": 0.30, "feature_request": 0.10,
}

START = dt.date(2026, 7, 6)
DAYS = 35


def sample_row(brand, day):
    weights = dict(CATEGORY_WEIGHTS_DEFAULT)

    # Inject the spike: from day 27 onward, LittleNest (Baby Care) sees a
    # sharp, sustained rise in packaging_failure + safety_urgent reports -
    # a realistic "bad batch" signature the anomaly detector should catch
    # well before a human manually notices it in the noise.
    if brand == "LittleNest (Baby Care)" and day >= 27:
        weights["packaging_failure"] = 0.42
        weights["safety_urgent"] = 0.22
        weights["positive_praise"] = 0.08

    cats = list(weights.keys())
    probs = list(weights.values())
    category = random.choices(cats, probs)[0]
    text = random.choice(TEMPLATES[category])

    rating = {
        "safety_urgent": random.choice([1]),
        "packaging_failure": random.choice([1, 1, 2]),
        "quality_defect": random.choice([1, 2, 2]),
        "delivery": random.choice([1, 2, 3]),
        "pricing": random.choice([2, 3]),
        "customer_service": random.choice([1, 2]),
        "positive_praise": random.choice([4, 5, 5]),
        "feature_request": random.choice([3, 4]),
    }[category]

    return {
        "review_id": None,
        "brand": brand,
        "source": random.choice(SOURCES),
        "date": (START + dt.timedelta(days=day)).isoformat(),
        "rating": rating,
        "text": text,
        "true_category": category,  # ground truth, for pipeline evaluation only
    }


def main():
    rows = []
    for day in range(DAYS):
        for brand in BRANDS:
            n = random.randint(3, 9)
            for _ in range(n):
                rows.append(sample_row(brand, day))

    df = pd.DataFrame(rows)
    df["review_id"] = [f"R{i:05d}" for i in range(len(df))]
    df = df[["review_id", "brand", "source", "date", "rating", "text", "true_category"]]
    df.to_csv(DATA_DIR / "feedback_raw.csv", index=False)
    print(f"Generated {len(df)} synthetic feedback rows across {len(BRANDS)} brands -> data/feedback_raw.csv")


if __name__ == "__main__":
    main()
