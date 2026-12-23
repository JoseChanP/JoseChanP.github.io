---
layout: project
title: Lidar and Visual-Inertial SLAM
description: Two systems that build a map and track the robot inside it at the same time, one from lidar and one from a stereo camera and motion sensor.
importance: 7
category: main
card_image: /assets/img/projects/slam_lidar_20.jpg
card_fit: contain
card_result: "Closed the loop on a full indoor route and textured the floor map"
result: Closed the loop on one of two indoor routes
result_label: The second route needed wheel odometry, because long hallways confused the scan matching.
dates: January – March 2026 (ECE 276A)
team: Solo projects
role: Everything except the recorded datasets, which the course provided
tools: [Python, NumPy, ICP, GTSAM, Extended Kalman filter, "SE(3)", Stereo vision]
media: /assets/img/projects/slam_lidar_20.jpg
media_alt: Three panels showing the robot's path, a black and white occupancy map of hallways and rooms, and the same map with real floor colors
media_caption: "First route. Left: the path. Middle: the occupancy map. Right: floor colors projected from the camera."
links:
  - label: Lidar SLAM report (PDF)
    url: /assets/pdf/reports/ece276a-lidar-slam.pdf
    icon: fas fa-file-pdf
  - label: Visual-inertial SLAM report (PDF)
    url: /assets/pdf/reports/ece276a-visual-inertial-slam.pdf
    icon: fas fa-file-pdf
---

## The problem

A robot that adds up its own motion slowly drifts, and after a few minutes its map no longer lines up. SLAM fixes this by comparing what the robot sees now with what it saw before.

## How the lidar version works

1. **Match scans.** ICP lines up each lidar scan with the last one to measure how the robot moved.
2. **Close loops.** When the robot returns to a place it has been, that match becomes a constraint, and GTSAM adjusts the whole path to agree with it.
3. **Draw the map.** The corrected path is used to build an occupancy map, then colored with the floor seen by a depth camera.

## How the camera version works

An extended Kalman filter tracks the robot's pose and the 3D position of visual landmarks together. The motion sensor predicts each step, and the stereo camera corrects it.

![Four plots of estimated paths and landmarks on two datasets. The corrected path in red separates from the motion-sensor-only path in dashed blue]({{ '/assets/img/projects/slam_vi.jpg' | relative_url }}){: .img-fluid }

Red is the corrected path. Dashed blue uses the motion sensor alone.

## What failed and how I fixed it

- **Hallways all look the same.** On the second route, ICP slid along the long walls and the map fell apart. I rejected matches that implied impossible motion and built the path on wheel odometry and the motion sensor instead.
- **The filter kept growing.** Each new landmark made every update slower. I processed observations one at a time, used only the 9 state columns each one affects, and dropped landmarks that had gone out of view.

![Three panels for the second route, showing the path, occupancy map and floor colors for a building with long hallways]({{ '/assets/img/projects/slam_lidar_21.jpg' | relative_url }}){: .img-fluid }

The second route, after switching to wheel odometry.

## Limits

Both run offline on recorded data. My reports judge them by the maps and paths, so I have no error figure to give. The course doesn't allow posting solution code, so I share the reports instead.
