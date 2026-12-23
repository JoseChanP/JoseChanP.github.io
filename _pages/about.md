---
layout: about
title: home
permalink: /
description: Jose A. Chan Pineda, M.S. Computer Science (Robotics) student at UC San Diego, looking for full-time robotics and AI roles from spring 2027.
---

<style>
  /* The hero has its own name heading. */
  header.post-header {
    display: none;
  }
</style>

{% capture has_photo %}{% file_exists assets/img/prof_pic.jpg %}{% endcapture %}

<div class="pf-hero">

{% if has_photo == 'true' %}
  <img src="{{ '/assets/img/prof_pic.jpg' | relative_url }}" alt="Jose A. Chan Pineda" class="pf-photo">
  {% endif %}

  <h1>Jose A. Chan Pineda</h1>
  <h2>M.S. Computer Science (Robotics) at UC San Diego</h2>

  <p class="pf-intro">
    I'm a master's student in Computer Science at UC San Diego, focusing on robotics and finishing in March 2027. I build robots that perceive, plan and act. Lately that means teaching a simulated humanoid to throw, helping robots find themselves on a map, and connecting learned controllers to a humanoid.
  </p>

  <p class="pf-open">
    <strong>I'm looking for full-time robotics and AI roles starting in spring 2027.</strong>
  </p>

  <p>
    <a class="pf-btn pf-btn-main" href="{{ '/assets/pdf/Jose_Chan_Resume.pdf' | relative_url }}"><i class="fas fa-file-pdf" aria-hidden="true"></i> Resume (PDF)</a>
    <a class="pf-btn" href="{{ '/projects/' | relative_url }}">See my projects</a>
  </p>

  <figure class="pf-video">
    <video data-loop autoplay muted loop playsinline preload="metadata" poster="{{ '/assets/img/projects/hero_poster.jpg' | relative_url }}" aria-label="A simulated humanoid robot picks up objects and throws them into boxes">
      <source src="{{ '/assets/video/projects/hero.mp4' | relative_url }}" type="video/mp4">
    </video>
    <figcaption>A simulated Unitree G1 picks up objects and throws them into boxes. Learning from its own throws cut its average miss from 45.2 to 10.5 cm. <a href="{{ '/projects/humanoid-tossingbot/' | relative_url }}">How it works</a></figcaption>
  </figure>

  <nav class="pf-nav" aria-label="Main sections">
    <a href="{{ '/projects/' | relative_url }}">
      <i class="fas fa-robot fa-2x" aria-hidden="true"></i>
      <h3>Projects</h3>
      <p>Robots, SLAM, planning and learning</p>
    </a>
    <a href="{{ '/experience/' | relative_url }}">
      <i class="fas fa-flask fa-2x" aria-hidden="true"></i>
      <h3>Experience</h3>
      <p>Research labs, teams and tutoring</p>
    </a>
    <a href="{{ '/education/' | relative_url }}">
      <i class="fas fa-graduation-cap fa-2x" aria-hidden="true"></i>
      <h3>Education</h3>
      <p>Degrees and coursework</p>
    </a>
  </nav>

  <div class="pf-social">
    <a href="https://github.com/JoseChanP" aria-label="GitHub"><i class="fab fa-github fa-2x" aria-hidden="true"></i></a>
    <a href="https://linkedin.com/in/jose-chan-89909925b" aria-label="LinkedIn"><i class="fab fa-linkedin fa-2x" aria-hidden="true"></i></a>
    <a href="mailto:Jcp316anton@gmail.com" aria-label="Email"><i class="fas fa-envelope fa-2x" aria-hidden="true"></i></a>
  </div>

</div>

{% include reduced_motion.liquid %}
