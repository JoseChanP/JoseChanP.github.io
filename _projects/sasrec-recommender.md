---
layout: project
title: Transformer Movie Recommender
description: "Built a transformer in PyTorch that predicts the next movie a user will rate, trained on 24.9M MovieLens ratings. It puts the right movie in its top 10 for 28.3% of users, 79% more often than a Markov chain, when ranking against 32,720 movies."
importance: 13
category: small
card_image: /assets/img/projects/sasrec_results.svg
card_fit: contain
card_result: "Right movie in the top 10 for 28.3% of users"
result: 28.3% top-10 hit rate
result_label: On held-out test ratings from 162,541 users. A Markov chain reaches 15.8%.
dates: Fall 2025 (CSE 158R), re-evaluated December 2026
team: Course team of three
role: Wrote the model and training code
tools: [Python, PyTorch, Transformers, Pandas, Markov chains]
media: /assets/img/projects/sasrec_results.svg
media_alt: Bar chart of top-10 hit rate. Most popular movies 4.5%, Markov chain 15.8%, Markov plus popularity 15.9%, AR(2) 17.6%, transformer 28.3%
links:
  - label: Code
    url: https://github.com/JoseChanP/Sequential-Recommender
    icon: fab fa-github
---

## The problem

What someone watches next depends on what they watched recently, not just on their overall taste. A sequential recommender uses the order.

## How it works

Each user's history becomes a sequence of movie and position embeddings. A transformer with causal attention reads the last 200 movies and scores every movie as the possible next one. Movies the user has already rated are left out.

Each user's last rating is the test answer and the one before it is used for tuning. Neither is used in training.

## What failed and how I fixed it

- **The test answers leaked into training.** My first training script included them, so its score wasn't valid. I separated training, validation and test ratings, retrained the model and measured again.
- **Gradients were accumulated incorrectly.** I fixed that in the same rewrite.

## Limits

Users are split by their own timelines, not by one global date, so training can include ratings that other users made later.
