---
layout: project
title: LoRA from Scratch
description: Fine-tuning a small language model by training only 0.05% of its weights, with the method written from scratch.
importance: 10
category: small
card_image: /assets/img/projects/lora_results.svg
card_fit: contain
card_result: "Matched full fine-tuning on science questions: 57.0% vs 57.4%"
result: 57.0% vs 57.4% for full fine-tuning
result_label: ARC science questions, training 270,336 weights instead of 494 million.
dates: December 2026 (CSE 256)
team: Solo project
role: Sole author
tools: [Python, PyTorch, Qwen2.5-0.5B, LoRA]
media: /assets/img/projects/lora_results.svg
media_alt: Bar charts of test accuracy on science questions and math problems for no training, LoRA rank 4, LoRA rank 32 and full fine-tuning
---

## The problem

Fine-tuning a language model normally updates every weight, which takes a lot of memory. LoRA freezes the model and trains a pair of small matrices next to each layer instead. I wanted to build it myself and see how much accuracy it gives up.

## How it works

I wrote the LoRA layers in PyTorch, added them to Qwen2.5-0.5B and compared four versions: no training, rank 4, rank 32 and full fine-tuning. Each one was tested on math word problems (GSM8K) and science questions (ARC).

## Result

Rank 4 came within half a point of full fine-tuning on science and slightly ahead on math (35.6% vs 33.2%). The math differences are small, so I read this as a tie.

## What failed and what I learned

- **Full fine-tuning started to memorize.** Its training loss dropped sharply as soon as the second pass over the data began, a sign that it was memorizing the training set.
- **Most of the gain was format.** Before training, the model wrote its answer in the requested format 0.4% of the time. Afterward it did so 96% to 99% of the time, while math accuracy rose by less than 3 points. The model mostly learned how to answer, not how to reason better.

The course doesn't allow posting solution code.
