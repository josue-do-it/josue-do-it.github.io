---
layout: page
title: Projects
permalink: /projects/
description:
nav: true
nav_order: 3
---

<p class="page-intro reveal" data-i18n
   data-en="Two projects that shaped my path: my engineering thesis in Benin, where I moved from mathematical modelling to machine learning, and my MSc research at AIMS, where I moved to vision, language and robotics."
   data-fr="Deux projets qui ont façonné mon parcours : mon mémoire d'ingénieur au Bénin, où je suis passé de la modélisation mathématique à l'apprentissage automatique, et ma recherche de MSc à l'AIMS, où je suis passé à la vision, au langage et à la robotique."
>Two projects that shaped my path: my engineering thesis in Benin, where I moved from mathematical modelling to machine learning, and my MSc research at AIMS, where I moved to vision, language and robotics.</p>

{% assign sorted_projects = site.projects | sort: "year" | reverse %}
<div class="project-timeline">
  {% for project in sorted_projects %}
  <div class="timeline-item">
    <span class="timeline-dot" aria-hidden="true"></span>
    <span class="timeline-year">{{ project.period | default: project.year }}</span>
    {% include project_card.liquid %}
  </div>
  {% endfor %}
</div>

<h2 data-i18n data-en="Recently on GitHub" data-fr="Récemment sur GitHub">Recently on GitHub</h2>
<p class="gh-intro" data-i18n
   data-en="Smaller experiments, course work and tools, pulled live from my GitHub."
   data-fr="Expériences, travaux de cours et outils, chargés en direct depuis mon GitHub."
>Smaller experiments, course work and tools, pulled live from my GitHub.</p>
<div class="gh-repos" data-gh-user="josue-do-it" data-gh-limit="6"
     data-gh-exclude="josue-do-it.github.io,josue-do-it,data_,yoloetest,lang6d-pose-yoloe,visionguard-mobile,helptodo,ganttapp,sentimentanal">
  <a class="hero-btn" href="https://github.com/josue-do-it?tab=repositories" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> github.com/josue-do-it</a>
</div>

<script src="{{ '/assets/js/lang.js' | relative_url }}"></script>
