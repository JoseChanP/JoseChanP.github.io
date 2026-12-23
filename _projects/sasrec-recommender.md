---
layout: project
title: Transformer Movie Recommender
description: A SASRec-style transformer that reads the movies someone has rated and predicts the next one.
importance: 13
category: small
card_image: /assets/img/recommender.png
card_result: "Trained on 24.9 million ratings. Accuracy is being re-measured"
result: Accuracy is being re-measured
result_label: I found a mistake in my first evaluation and withdrew the number.
dates: Fall 2025 (CSE 158R)
team: Course team of three
role: Wrote the model and training code
tools: [Python, PyTorch, Transformers, Pandas, Markov chains]
media: /assets/img/recommender.png
media_alt: Code from the recommender's transformer model
links:
  - label: Code
    url: https://github.com/JoseChanP/Sequential-Recommender
    icon: fab fa-github
---

## The problem

What someone watches next depends on what they watched recently, not just on their overall taste. A sequential recommender uses the order.

## How it works

Each user's history becomes a sequence of movie and genre embeddings. A transformer with causal attention reads it and scores all 32,720 movies as the possible next one. The data is MovieLens 25M: 24,945,870 ratings from 162,541 users.

## What failed and how I'm fixing it

My first training script included the test answers, so the accuracy I reported was not valid. I also found a bug in how gradients were accumulated. I rewrote the split into separate training, validation and test sets and am re-running it. I'll post the new number here.
