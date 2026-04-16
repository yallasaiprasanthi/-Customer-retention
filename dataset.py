import pandas as pd
import numpy as np
import random
from datetime import datetime, timedelta

# -----------------------------
# CONFIG
# -----------------------------
NUM_USERS = 1000
EVENTS_PER_USER = (15, 50)

users = []
events = []

start_date = datetime(2025, 1, 1)

# -----------------------------
# CREATE USERS
# -----------------------------
for user_id in range(1, NUM_USERS + 1):
    signup = start_date + timedelta(days=random.randint(0, 100))
    users.append({
        "user_id": user_id,
        "signup_date": signup
    })

# -----------------------------
# EVENT TYPES
# -----------------------------
event_types = [
    "search", "view_product", "add_to_cart",
    "payment_start", "payment_success",
    "payment_fail", "exit", "error"
]

weights = [4, 3, 3, 2, 2, 1, 2, 1]

# -----------------------------
# GENERATE EVENTS
# -----------------------------
for user in users:
    user_id = user["user_id"]
    num_events = random.randint(*EVENTS_PER_USER)
    last_time = user["signup_date"]

    cart_buffer = 0

    for _ in range(num_events):
        event = random.choices(event_types, weights=weights)[0]
        last_time += timedelta(minutes=random.randint(1, 120))

        metadata = {}

        # 🔍 SEARCH
        if event == "search":
            metadata["search_query"] = random.choice(["phone", "laptop", "shoes", "watch"])
            metadata["results_count"] = random.choice([0, 5, 10])
            metadata["clicked"] = 1 if metadata["results_count"] > 0 else 0

        # 👀 VIEW PRODUCT
        elif event == "view_product":
            metadata["product_id"] = random.randint(100, 200)
            metadata["product_price"] = random.randint(500, 50000)

        # 🛒 ADD TO CART
        elif event == "add_to_cart":
            metadata["product_id"] = random.randint(100, 200)
            metadata["product_price"] = random.randint(500, 50000)
            cart_buffer += 1

        # 💳 PAYMENT START
        elif event == "payment_start":
            metadata["payment_attempted"] = 1

        # 💳 PAYMENT SUCCESS
        elif event == "payment_success":
            if cart_buffer > 0:
                metadata["payment_status"] = "success"
                metadata["amount"] = random.randint(500, 50000)
                cart_buffer -= 1

        # 💳 PAYMENT FAIL
        elif event == "payment_fail":
            metadata["payment_status"] = "fail"
            metadata["failure_reason"] = random.choice(
                ["insufficient_balance", "network_error"]
            )

        # ⚠️ ERROR
        elif event == "error":
            metadata["error_flag"] = 1
            metadata["page_load_time"] = random.uniform(1, 5)

        events.append({
            "user_id": user_id,
            "event_type": event,
            "timestamp": last_time,
            **metadata
        })

# -----------------------------
# DATAFRAMES
# -----------------------------
events_df = pd.DataFrame(events)
users_df = pd.DataFrame(users)

# -----------------------------
# FEATURE ENGINEERING
# -----------------------------

# 📉 Engagement
engagement = events_df.groupby("user_id").agg(
    total_events=("event_type", "count"),
    last_active=("timestamp", "max")
).reset_index()

# 🔍 SEARCH FEATURES
search = events_df[events_df["event_type"] == "search"]

search_features = search.groupby("user_id").agg(
    search_count=("event_type", "count"),
    search_failure_rate=("results_count", lambda x: (x == 0).mean()),
    search_ctr=("clicked", "mean")
).reset_index()

# 🛒 CART FEATURES
cart = events_df[events_df["event_type"] == "add_to_cart"]
payment_success = events_df[events_df["event_type"] == "payment_success"]

cart_count = cart.groupby("user_id").size().reset_index(name="cart_count")
payment_count = payment_success.groupby("user_id").size().reset_index(name="payment_success")

cart_merge = pd.merge(cart_count, payment_count, on="user_id", how="left").fillna(0)

cart_merge["cart_abandonment"] = 1 - (
    cart_merge["payment_success"] / cart_merge["cart_count"]
)
cart_merge["cart_abandonment"] = cart_merge["cart_abandonment"].clip(0, 1)

# 💳 PAYMENT FAILURE
payment_fail = events_df[events_df["event_type"] == "payment_fail"]
payment_failures = payment_fail.groupby("user_id").size().reset_index(name="payment_failures")

# ⚠️ EXPERIENCE
errors = events_df[events_df["event_type"] == "error"]
experience = errors.groupby("user_id").agg(
    error_count=("error_flag", "count"),
    avg_load_time=("page_load_time", "mean")
).reset_index()

# 💸 AFFORDABILITY
cart_value = cart.groupby("user_id")["product_price"].mean().reset_index(name="avg_cart_value")

# -----------------------------
# MERGE ALL
# -----------------------------
final = users_df.merge(engagement, on="user_id", how="left")
final = final.merge(search_features, on="user_id", how="left")
final = final.merge(cart_merge[["user_id", "cart_abandonment"]], on="user_id", how="left")
final = final.merge(payment_failures, on="user_id", how="left")
final = final.merge(experience, on="user_id", how="left")
final = final.merge(cart_value, on="user_id", how="left")

final.fillna(0, inplace=True)

# -----------------------------
# ADD INTELLIGENCE FEATURES
# -----------------------------

# 💸 Affordability
final["affordability_issue"] = (
    (final["avg_cart_value"] > 20000) &
    (final["cart_abandonment"] > 0.7)
).astype(int)

# 🔄 Switching Risk
final["switching_risk"] = (
    (final["total_events"] < 20) &
    (final["cart_abandonment"] > 0.5)
).astype(int)

# 📉 Engagement Drop
final["low_engagement"] = (final["total_events"] < 12).astype(int)

# -----------------------------
# 🧠 REALISTIC CHURN LOGIC (WITH NOISE)
# -----------------------------
final["churn_label"] = (
    (final["low_engagement"] == 1) |
    (final["search_failure_rate"] > 0.6) |
    (final["cart_abandonment"] > 0.8) |
    (final["payment_failures"] > 3) |
    (final["affordability_issue"] == 1)
).astype(int)

# 🔥 ADD RANDOMNESS (IMPORTANT)
noise = np.random.rand(len(final)) < 0.1
final.loc[noise, "churn_label"] = 1 - final.loc[noise, "churn_label"]

# -----------------------------
# SAVE FILES
# -----------------------------
events_df.to_csv("events.csv", index=False)
final.to_csv("final_dataset.csv", index=False)

print("✅ FINAL realistic dataset generated!")