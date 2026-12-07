---
layout: page
title: Smart Greenhouse Fertigation
title_fr: Fertigation intelligente en serre
description: An IoT sensor network and a predictive model that automate irrigation and fertilisation for greenhouse tomatoes and peppers.
description_fr: Un réseau de capteurs IoT et un modèle prédictif qui automatisent l'irrigation et la fertilisation des tomates et poivrons sous serre.
year: 2024
period: Apr – Oct 2024
place: Engineering thesis · ENSGMM, Benin · with Green Tech Innovation (GTI)
place_fr: Mémoire d'ingénieur · ENSGMM, Bénin · avec Green Tech Innovation (GTI)
img:
importance: 2
tags: [IoT, Machine Learning, Agriculture, Time Series]
links:
  - label: Presented at JSA5 · RESER-UEMOA
    label_fr: Présenté aux JSA5 · RESER-UEMOA
    url:
    icon: fa-solid fa-person-chalkboard
---

<div class="project-hero reveal">
  <span class="project-kicker" data-i18n data-en="Engineering thesis · ENSGMM, Benin · 2024" data-fr="Mémoire d'ingénieur · ENSGMM, Bénin · 2024">Engineering thesis · ENSGMM, Benin · 2024</span>
  <p class="project-lead" data-i18n
     data-en="In a greenhouse, water and fertiliser are usually applied on a fixed schedule, whatever the plants actually need. This project replaces the schedule with measurements and a model."
     data-fr="Dans une serre, l'eau et l'engrais sont souvent apportés selon un calendrier fixe, quels que soient les besoins réels des plantes. Ce projet remplace le calendrier par des mesures et un modèle."
  >In a greenhouse, water and fertiliser are usually applied on a fixed schedule, whatever the plants actually need. This project replaces the schedule with measurements and a model.</p>
</div>

<figure class="project-figure project-diagram reveal" aria-label="System overview">
  <svg viewBox="0 0 720 150" role="img" aria-labelledby="fert-title">
    <title id="fert-title">Sensors in the greenhouse send data to a predictive model, which drives irrigation and fertilisation</title>
    <defs>
      <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" fill="currentColor"/>
      </marker>
    </defs>
    <g class="node"><rect x="10" y="35" width="150" height="80" rx="14"/><text x="85" y="70">IoT sensors</text><text x="85" y="92" class="sub">greenhouse</text></g>
    <g class="node"><rect x="195" y="35" width="150" height="80" rx="14"/><text x="270" y="70">Real-time</text><text x="270" y="92" class="sub">monitoring</text></g>
    <g class="node accent"><rect x="380" y="35" width="150" height="80" rx="14"/><text x="455" y="70">Predictive</text><text x="455" y="92" class="sub">model</text></g>
    <g class="node"><rect x="565" y="35" width="145" height="80" rx="14"/><text x="637" y="70">Irrigation &amp;</text><text x="637" y="92" class="sub">fertilisation</text></g>
    <g class="edge"><line x1="160" y1="75" x2="192" y2="75" marker-end="url(#arr)"/><line x1="345" y1="75" x2="377" y2="75" marker-end="url(#arr)"/><line x1="530" y1="75" x2="562" y2="75" marker-end="url(#arr)"/></g>
    <path class="edge loop" d="M637,115 C637,145 85,145 85,117" marker-end="url(#arr)"/>
  </svg>
  <figcaption data-i18n
     data-en="Closed loop: sensors measure, the model decides, the actuators water and feed, and the sensors measure the effect."
     data-fr="Boucle fermée : les capteurs mesurent, le modèle décide, les actionneurs arrosent et fertilisent, et les capteurs mesurent l'effet."
  >Closed loop: sensors measure, the model decides, the actuators water and feed, and the sensors measure the effect.</figcaption>
</figure>

<h2 data-i18n data-en="What I built" data-fr="Ce que j'ai construit">What I built</h2>

<ol class="project-steps">
  <li class="reveal">
    <strong data-i18n data-en="A sensor network" data-fr="Un réseau de capteurs">A sensor network</strong>
    <span data-i18n
          data-en="Designed an IoT sensor network that monitors greenhouse conditions in real time."
          data-fr="Conception d'un réseau de capteurs IoT qui surveille les conditions de la serre en temps réel."
    >Designed an IoT sensor network that monitors greenhouse conditions in real time.</span>
  </li>
  <li class="reveal">
    <strong data-i18n data-en="A predictive model" data-fr="Un modèle prédictif">A predictive model</strong>
    <span data-i18n
          data-en="Trained a model on the collected sensor data to decide when and how much to irrigate and fertilise."
          data-fr="Entraînement d'un modèle sur les données des capteurs pour décider quand et combien irriguer et fertiliser."
    >Trained a model on the collected sensor data to decide when and how much to irrigate and fertilise.</span>
  </li>
  <li class="reveal">
    <strong data-i18n data-en="Two real crops" data-fr="Deux cultures réelles">Two real crops</strong>
    <span data-i18n
          data-en="Designed around the needs of greenhouse tomatoes and peppers."
          data-fr="Conçu autour des besoins de la tomate et du poivron sous serre."
    >Designed around the needs of greenhouse tomatoes and peppers.</span>
  </li>
</ol>

<h2 data-i18n data-en="Context" data-fr="Contexte">Context</h2>

<p data-i18n
   data-en="This was the final project of my engineer's degree in Mathematical Engineering and Modelling at ENSGMM (Benin), carried out during my internship at Green Tech Innovation (GTI) SARL in Abomey-Calavi. I presented it at the 5th Annual Scientific Days of the RESER-UEMOA (JSA5) at the University of Abomey-Calavi. It is where I moved from mathematical modelling to applied machine learning."
   data-fr="C'était le projet de fin d'études de mon diplôme d'ingénieur en Génie Mathématique et Modélisation à l'ENSGMM (Bénin), réalisé pendant mon stage chez Green Tech Innovation (GTI) SARL à Abomey-Calavi. Je l'ai présenté aux 5es Journées Scientifiques Annuelles du RESER-UEMOA (JSA5) à l'Université d'Abomey-Calavi. C'est là que je suis passé de la modélisation mathématique à l'apprentissage automatique appliqué."
>This was the final project of my engineer's degree in Mathematical Engineering and Modelling at ENSGMM (Benin), carried out during my internship at Green Tech Innovation (GTI) SARL in Abomey-Calavi. I presented it at the 5th Annual Scientific Days of the RESER-UEMOA (JSA5) at the University of Abomey-Calavi. It is where I moved from mathematical modelling to applied machine learning.</p>

<h2 data-i18n data-en="Stack" data-fr="Outils">Stack</h2>

<p class="project-stack">Python · IoT sensors · Machine learning · Time series</p>

{% include project_links.liquid %}

<script src="{{ '/assets/js/lang.js' | relative_url }}"></script>
