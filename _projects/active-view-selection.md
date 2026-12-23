---
layout: project
title: Choosing the Most Useful Camera Views
description: Which 5, 10 or 20 photos tell you the most about a 3D scene? We posed it as a convex optimization problem, which also shows how close an answer is to the best possible one.
importance: 6
category: main
card_image: /assets/img/projects/view_selection_scene.jpg
card_result: "Matched or beat greedy selection in 30 of 39 cases"
result: Matched or beat greedy selection in 30 of 39 cases
result_label: 13 scenes, choosing 5, 10 or 20 views. The score is geometric information, not image quality.
dates: January – March 2026 (CSE 203B course paper)
team: Team of four, with Elaine Chao, Patryk Tomalak and Ching-Hao Wang
role: First author. I set up the problem, derived the relaxation, dual and optimality conditions, ran the experiments and led the team.
tools: [Python, Convex optimization, 3D Gaussian splatting, Frank-Wolfe, D-optimal design]
media: /assets/img/projects/view_selection_scene.jpg
media_alt: A 3D point cloud of a scene with red crosses marking the selected camera positions around it
media_caption: Selected camera positions (red) around a Gaussian splatting scene. Figure from our paper.
links:
  - label: Paper (PDF)
    url: /assets/pdf/reports/active-view-selection.pdf
    icon: fas fa-file-pdf
  - label: Code
    url: https://github.com/PTomalak/CSE203b
    icon: fab fa-github
---

## The problem

3D reconstruction works better with well-chosen photos, but taking and processing each one costs time. The usual shortcut is greedy: keep adding whichever view helps most right now. It is fast, but it doesn't say how far the result is from the best possible set.

## How it works

1. **Score.** Each view's value is how much it narrows down the scene's geometry (D-optimal experimental design).
2. **Relax.** Letting views be chosen fractionally makes the problem convex, so it can be solved to a known accuracy with a Frank-Wolfe method.
3. **Round.** The fractional answer is turned back into a real set of views, then improved by swapping views in and out.

Patryk Tomalak implemented the solver, Elaine Chao studied the rounding methods, and Ching-Hao Wang proved an equivalence result.

## Result

![Bar charts of information gained in 13 scenes with 5, 10 and 20 views. Our method and greedy are close to each other and well above uniform and random selection]({{ '/assets/img/projects/view_selection_results.jpg' | relative_url }}){: .img-fluid }

Our method matched or beat greedy in 30 of 39 cases. The gap between our answer and the theoretical best stayed under 5%.

## What failed and how we fixed it

Simply keeping the highest-weighted views after the convex step was not good enough. Swapping views in and out one at a time closed the gap.

## Limits

Greedy is faster: 1 to 8 seconds, while our swap step alone adds 9 to 280 seconds. A higher score means more geometric information. We did not show that it gives better-looking renders.
