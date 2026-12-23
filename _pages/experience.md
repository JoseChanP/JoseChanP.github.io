---
layout: page
title: Experience
permalink: /experience/
description: Research, robotics team and teaching experience of Jose A. Chan Pineda.
nav: true
nav_order: 2
---

<style>
  header.post-header {
    display: none;
  }

  .container {
    max-width: 1100px;
  }
</style>

{% include back_button.html %}

{% comment %} Links to project pages appear only when that page exists. {% endcomment %}
{% assign urls = site.projects | map: "url" %}

<h1 class="pf-title"><i class="fas fa-flask" aria-hidden="true"></i>Experience</h1>

<div class="pf-entry pf-dark">
  <div class="pf-entry-head">
    <div>
      <h3>PIER Lab, UC San Diego</h3>
      <div class="pf-entry-sub">Researcher</div>
    </div>
    <span class="pf-date">Fall 2026 – present</span>
  </div>
  <ul>
    <li>Build localization for a home humanoid robot, so it can find itself on a saved lidar map and say when it isn't sure.</li>
    <li>Turn photos of a real room into a simulated copy the robot can practice in.</li>
  </ul>
  {% if urls contains "/projects/humanoid-localization-real-to-sim/" %}<p><a href="{{ '/projects/humanoid-localization-real-to-sim/' | relative_url }}">About this project</a></p>{% endif %}
</div>

<div class="pf-entry pf-dark">
  <div class="pf-entry-head">
    <div>
      <h3>ARC Lab, UC San Diego</h3>
      <div class="pf-entry-sub">Researcher</div>
    </div>
    <span class="pf-date">Spring – Fall 2026</span>
  </div>
  <ul>
    <li>Moved a learned lower-body controller for the Unitree G1 humanoid from its training simulator to MuJoCo and onto the robot.</li>
    <li>Connected NVIDIA's GR00T vision-language-action model to drive the robot's arms in simulation.</li>
    <li>Started with a Franka arm: a cube-lifting policy in Isaac Lab and a <a href="https://github.com/JoseChanP/ArcLabInternshipProject">teleoperation setup</a> that records demonstrations.</li>
  </ul>
  {% if urls contains "/projects/g1-groot/" %}<p><a href="{{ '/projects/g1-groot/' | relative_url }}">About the G1 project</a> · <a href="{{ '/projects/franka-cube-lifting/' | relative_url }}">About the Franka project</a></p>{% endif %}
</div>

<div class="pf-entry pf-dark">
  <div class="pf-entry-head">
    <div>
      <h3>Triton Robotics, UC San Diego</h3>
      <div class="pf-entry-sub">Autonomy team member</div>
    </div>
    <span class="pf-date">2026</span>
  </div>
  <ul>
    <li>Found and fixed a simulator bug that had invalidated the team's earlier camera tests.</li>
    <li>Built a tool that separates constant offset from random noise in the robot's target detections.</li>
    <li>Added height estimation to the target tracker and set up the software on an NVIDIA Jetson.</li>
  </ul>
  <p><a href="{{ '/projects/triton-robotics/' | relative_url }}">About this project</a></p>
</div>

<h2 class="pf-h2">Teaching and projects</h2>

<div class="pf-entry pf-dark">
  <ul>
    <li><strong>Tutor, CSE 151A (Machine Learning) and CSE 8A (Intro to Python)</strong>, March – July 2025 and August – September 2024. Held office hours for a machine learning class of more than 150 students and led discussions for new programmers.</li>
    <li><strong>Machine learning engineer, ACM Projects AI</strong>, August – October 2024. Collected 763,046 news headlines and trained a model of stock movement.</li>
  </ul>
</div>
