---
layout: project
title: Monocular Visual Odometry
description: Recovering a car's path from a single video camera by tracking how points move between frames.
importance: 12
category: small
card_image: /assets/img/projects/odom_poster.jpg
card_video: /assets/video/projects/odom.mp4
card_fit: contain
card_result: "Rebuilds the path of a KITTI driving sequence from one camera"
result: Rebuilds a driving path from one camera
result_label: Tested on the KITTI driving dataset. I don't have an error figure for this one.
dates: "2025"
team: Personal project
role: Sole author
tools: [Python, OpenCV, NumPy, Optical flow, Epipolar geometry]
media: /assets/img/projects/odom_poster.jpg
video: /assets/video/projects/odom.mp4
media_alt: Street video from a car with tracked points drawn on it
media_caption: Points tracked from frame to frame.
---

## The problem

A single camera shows how the scene moves, but not how far. Visual odometry turns that motion into the camera's path.

## How it works

1. **Track points.** Lucas-Kanade optical flow follows corners from one frame to the next.
2. **Recover the motion.** The essential matrix, estimated with RANSAC to ignore bad tracks, gives the rotation and direction of travel.
3. **Chain the steps.** Adding up each small motion gives the full path, which is compared with the dataset's ground truth.

## What makes it hard

One camera can't measure absolute scale, and small errors add up over a long drive. A later project of mine adds a motion sensor and a factor graph: [visual-inertial SLAM on KITTI](https://github.com/JoseChanP/visual-inertial-slam-3d-reconstruction).
