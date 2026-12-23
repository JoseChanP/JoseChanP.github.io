---
layout: project
title: Humanoid TossingBot
description: A simulated Unitree G1 humanoid picks up objects it has never seen and throws them into boxes. It starts from physics, then learns to correct its own misses.
importance: 1
category: main
card_image: /assets/img/projects/hero_poster.jpg
card_video: /assets/video/projects/hero.mp4
card_result: "Average miss on unseen objects: 45.2 cm down to 10.5 cm"
result: 45.2 cm → 10.5 cm average miss
result_label: On 10 object types held out of training, arm-only throws, all in simulation. 88% landed inside the box footprint.
dates: November – December 2026 (ECE 276C final project)
team: Solo project
role: Everything, from the simulation and controllers to the learning, evaluation and report
tools: [Python, MuJoCo, PyTorch, Unitree G1, Gradient-boosted trees, Fully convolutional network]
media: /assets/img/projects/hero_poster.jpg
video: /assets/video/projects/tossingbot.mp4
media_alt: A simulated humanoid robot picks objects off a small table and throws them into a grid of boxes
media_caption: The vision agent picks and throws in simulation. The inset shows the overhead view it uses.
links:
  - label: Report (PDF)
    url: /assets/pdf/reports/humanoid-tossingbot.pdf
    icon: fas fa-file-pdf
  - label: Code
    url: https://github.com/JoseChanP/humanoid-tossingbot
    icon: fab fa-github
---

## The problem

Throwing lets a robot place things farther away than it can reach. The physics looks simple: pick a release speed and angle, and the object follows an arc. In practice, objects slip, rotate and leave the hand a little late, and each shape does it differently. I wanted to know how much of that error a robot could learn to fix from its own throws, following the idea in Google's [TossingBot](https://tossingbot.cs.princeton.edu/).

## How it works

1. **Physics first.** A ballistic model picks the release speed. A smooth swing and inverse kinematics turn it into arm motion.
2. **Feedforward control.** Adding the torques the arm should need makes it track the swing better. This alone cuts the miss to 20.7 cm.
3. **Learned correction.** Gradient-boosted trees learn from the robot's own throws how to adjust the release speed and direction.
4. **Vision.** A separate agent sees one overhead depth and color image. A 0.78M-parameter network chooses where to grasp and how to throw. It trained on 20,500 attempts that it labeled itself.
5. **Whole body.** Adding the waist and trunk extends the range to 3.5 m.

## Result

![Bar chart of average miss on held-out objects. Physics only 45.2 cm, physics plus feedforward 20.7 cm, learning only 11.7 cm, physics plus learned correction 10.5 cm]({{ '/assets/img/projects/tossingbot_results.svg' | relative_url }}){: .img-fluid }

Each method was tested on 2,400 throws across 40 object types. The chart shows the 10 types that were kept out of training. Whole-body throws out to 3.5 m missed by 16.8 cm on average, and 79% landed inside the box footprint.

## What failed and how I fixed it

- **The hand hit the table.** In 7 of 8 vision episodes I inspected, the hand swept through the pick table between the grasp and the throw. A safer transfer path cut that to 1 of 8.
- **Vision throws were stuck at a 19 cm median miss.** I expected mass to be the missing information, but giving the network the true mass changed nothing. The real cause was how the object sat in the hand. Re-planning each throw from the measured grip cut the median miss to 14.7 cm and raised full pick-and-throw success on unseen objects from 32% to 42%.

## Limits

This is simulation only, with the robot's pelvis fixed in place, and the grip measurement reads the object's position from the simulator. In the vision agent, the physics-based and learning-only versions tied.
