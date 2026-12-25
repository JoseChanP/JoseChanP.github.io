---
layout: project
title: Lost & Found Robot
description: Show this small car an object, and it explores an unfamiliar room, recognizes the object and drives to it.
importance: 4
category: main
card_image: /assets/img/projects/lost_found_poster.jpg
card_video: /assets/video/projects/lost_found_card.mp4
card_result: "A physical robot that maps a room, finds the object and drives to it"
result: Found and drove to a shown target in an unknown room
result_label: On a physical robot, running on its own computer. The video shows the run.
dates: Fall 2025 (ECE/MAE 148 final project)
team: Team of four, with Kaz Veitas, Jan-Yo (Mat) Hsu and Adriel Landeros
role: Worked across all of the code, including exploration, recognition and approach
tools: [ROS 2 Foxy, Nav2, SLAM Toolbox, OAK-D camera, YOLOv8n, MobileNetV2, LD06 lidar, Raspberry Pi 5, Docker, Python]
media: /assets/img/projects/lost_found_poster.jpg
video: /assets/video/projects/lost_found.mp4
media_alt: A small robot car explores a room. A map grows on the left while its camera view and the robot are shown on the right.
media_caption: "The team's demo. Left: the map as it grows. Right: the robot and its camera view."
links:
  - label: Code
    url: https://github.com/UCSD-ECEMAE-148/fall-2025-final-project-team-10
    icon: fab fa-github
---

## The problem

Finding a lost item means searching a place you have no map of, for an object nobody trained the robot on. We wanted a robot that could be shown something once and then go find it.

## How it works

1. **Remember the object.** The camera sees the object and stores a compact description of it from MobileNetV2.
2. **Explore.** SLAM Toolbox builds a map from the lidar, and the robot drives toward the edge of what it has mapped so far using Nav2.
3. **Recognize.** YOLOv8n finds objects in each frame, and the robot compares each one with the stored description. No retraining is needed.
4. **Approach.** A simple controller steers toward the match and stops when it fills more than half of the frame. A priority switch lets it take over from exploration.

## Result

The robot explored a room it had no map for, recognized the target it had been shown and drove to it. In this demo, the target was a teammate.

## What failed and how we fixed it

- **The camera feed stalled.** Running mapping, navigation and recognition together overloaded the Raspberry Pi, and the camera kept choking on data. It took us about a week to solve.
- **Depth was too slow.** Computing a distance for every pixel added too much lag. We switched to a cheaper clue: the more of the frame the object fills, the closer it is.
- **Short circuits.** Our laser-cut metal base plate shorted some of the electronics. The answer was tape around the boards and a different base plate.

## Limits

SLAM Toolbox, Nav2 and the frontier exploration package are existing tools. Our work was the recognition, the approach, and making it all run together on a small computer.
