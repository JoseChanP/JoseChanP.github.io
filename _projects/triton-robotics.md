---
layout: project
title: "Triton Robotics: Tracking and Evaluation"
description: Tools and fixes for a RoboMaster robot that detects armor panels, estimates their motion and aims at them.
importance: 5
category: main
card_image: /assets/img/projects/triton_bias_noise.svg
card_fit: contain
card_result: "Found the simulator bug that invalidated earlier camera tests"
result: Found a silent bug that had invalidated earlier camera tests
result_label: The simulator was overwriting its own camera settings.
dates: "2026"
team: Triton Robotics, UC San Diego's RoboMaster team
role: Autonomy team member, working on estimation, simulation and evaluation
tools: [ROS 2, C++, Python, Kalman filter, TensorRT, NVIDIA Jetson, tf2, systemd]
media: /assets/img/projects/triton_bias_noise.svg
media_alt: Two scatter plots of made-up points. One is a tight cluster away from the center, labeled mostly bias. The other is spread around the center, labeled mostly noise.
media_caption: An illustration with made-up points of what the evaluation tool separates.
---

## The problem

The robot finds an opponent's armor panels, predicts where they will be and aims there. When it misses, the cause could be detection, calibration, tracking or timing. The team needed a way to tell which.

## What I did

- **Fixed the simulator.** Teammates had been testing different camera fields of view. I found that the simulator was quietly overwriting the camera settings, which made those tests invalid. I fixed it and made the settings configurable.
- **Built an evaluation tool.** It compares detected panel positions with the simulator's true positions, then separates constant offset (fix the calibration) from random scatter (filter it).
- **Wrote a message audit.** ROS 2 can drop messages without an error when two programs use mismatched settings. After tracing one such case in the aiming code, I wrote a script that checks for them.
- **Extended the tracker.** The Kalman filter now estimates height too, so it can follow robots on ramps. I also replaced hard-coded offsets with standard transforms and one calibration matrix.
- **Set up the Jetson.** I got the TensorRT detector running and added services that restart the software if it stops.

## What failed

The tracker still struggles when a target spins and tilts at the same time. That is the main open problem.

## Limits

These tests were in simulation and on the bench, not in a match.
