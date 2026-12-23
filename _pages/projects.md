---
layout: page
title: Projects
permalink: /projects/
description: Robotics, SLAM, planning and machine learning projects by Jose A. Chan Pineda.
nav: true
nav_order: 1
---

<style>
  header.post-header {
    display: none;
  }

  .container {
    max-width: 1400px;
  }
</style>

{% include back_button.html %}

<h1 class="pf-title"><i class="fas fa-robot" aria-hidden="true"></i>Projects</h1>
<p class="pf-lead">Robotics first, then the perception, planning and computing work behind it. Each page covers the problem, what I did, the result and what went wrong along the way.</p>

{% assign all = site.projects | where: "layout", "project" | sort: "importance" %}
{% assign main = all | where: "category", "main" %}
{% assign small = all | where: "category", "small" %}

<div class="pf-grid">
{% for project in main %}{% include project_card.liquid project=project %}{% endfor %}
</div>

<h2 class="pf-h2">More projects</h2>

<div class="pf-grid">
{% for project in small %}{% include project_card.liquid project=project %}{% endfor %}
</div>

{% include reduced_motion.liquid %}
