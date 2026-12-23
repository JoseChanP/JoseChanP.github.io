---
layout: project
title: RRT* Planning and Trajectory Tracking
description: Planning collision-free paths through 3D obstacle courses, and steering a wheeled robot along a path past obstacles.
importance: 9
category: small
card_image: /assets/img/projects/rrt_star.jpg
card_result: "Planned a path in all 7 test environments"
result: Planned a path in 7 of 7 environments
result_label: Two moving-goal tests with 8 goals each took 0.04 s and 0.10 s in total.
dates: May – June 2026 (ECE 276B)
team: Solo projects
role: Sole author of both
tools: [Python, KD-tree, CasADi, IPOPT, NumPy]
media: /assets/img/projects/rrt_star.jpg
media_alt: Planned paths through 3D environments filled with block obstacles
media_caption: Paths found by the planner in the 3D test environments.
links:
  - label: RRT* report (PDF)
    url: /assets/pdf/reports/ece276b-rrt-star.pdf
    icon: fas fa-file-pdf
  - label: Trajectory tracking report (PDF)
    url: /assets/pdf/reports/ece276b-trajectory-tracking.pdf
    icon: fas fa-file-pdf
---

## The problem

Moving safely takes two steps: find a path that avoids obstacles, then follow it even when the robot is pushed off course.

## How it works

**Planning.** RRT* grows a tree of reachable points toward the goal. A KD-tree finds neighbors quickly, and collision checks run on many points at once.

**Tracking.** I compared two ways to follow a figure-eight past four obstacles. One solves a small optimization problem at every step (CEC). The other looks up its action in a policy computed ahead of time (GPI).

![Two plots of a robot following a figure-eight path past circular obstacles. Online optimization on the left stays close to the path. The precomputed policy on the right takes detours]({{ '/assets/img/projects/trajectory_tracking.jpg' | relative_url }}){: .img-fluid }

Left: online optimization. Right: the precomputed policy.

| Method                    | Total position error | Time per step | Memory       |
| ------------------------- | -------------------- | ------------- | ------------ |
| Online optimization (CEC) | 54.0                 | 5–20 ms       | negligible   |
| Precomputed policy (GPI)  | 110.7                | 0.037 ms      | 9.3 GB table |

## What failed and how I fixed it

- **The maze was slow.** The tree tried long jumps that kept hitting walls. Limiting each step to 2 units and aiming at the goal more often cut planning time from 17.2 to 6.7 seconds, for a slightly longer path.
- **The precomputed policy took detours.** On its grid, the safety margin it needs closes off the narrow gap between obstacles, so it drives around them. Tuning can't fix that, because it comes from how the problem is set up.

## Limits

One map, Monza, still takes 68 seconds. The planner stops at the first path it finds, so the paths are not the shortest possible. In tracking, the online optimizer crossed the conservative safety boundary by 5 cm. The course doesn't allow posting solution code, so I share the reports instead.
