---
layout: page
title: PoseLingua-6D
title_fr: PoseLingua-6D
description: Language-guided, model-free 6D pose estimation of unseen objects for robotic grasping.
description_fr: Estimation de pose 6D sans modèle, guidée par le langage, d'objets jamais vus pour la saisie robotique.
year: 2026
period: Mar – Jul 2026
place: MSc research thesis · AIMS South Africa
place_fr: Mémoire de recherche MSc · AIMS Afrique du Sud
img: assets/img/projects/poselingua-6d-pipeline.jpg
importance: 1
tags: [Computer Vision, 6D Pose, Open-Vocabulary Detection, LLMs, Robotics]
links:
  - label: Paper · NeurIPS 2026 ESR Workshop
    label_fr: Article · Atelier NeurIPS 2026 ESR
    url: /publications/
    icon: fa-solid fa-file-lines
  - label: Code
    label_fr: Code
    url: https://github.com/josue-do-it/lang6d-pose-yoloe
    icon: fa-brands fa-github
  - label: Project page
    label_fr: Page du projet
    url: https://josue-do-it.github.io/lang6d-pose-yoloe/
    icon: fa-solid fa-arrow-up-right-from-square
---

<div class="project-hero reveal">
  <span class="project-kicker" data-i18n data-en="MSc thesis · AIMS South Africa · 2026" data-fr="Mémoire de MSc · AIMS Afrique du Sud · 2026">MSc thesis · AIMS South Africa · 2026</span>
  <p class="project-lead" data-i18n
     data-en="A robot is told “please pick up the green can”. It has never seen that can, and nobody gave it a 3D model of it. PoseLingua-6D turns that sentence into a full 6D pose (rotation and translation) the robot can grasp."
     data-fr="On dit à un robot « s'il te plaît, prends la canette verte ». Il n'a jamais vu cette canette et personne ne lui a fourni de modèle 3D. PoseLingua-6D transforme cette phrase en une pose 6D complète (rotation et translation) exploitable pour la saisie."
  >A robot is told “please pick up the green can”. It has never seen that can, and nobody gave it a 3D model of it. PoseLingua-6D turns that sentence into a full 6D pose (rotation and translation) the robot can grasp.</p>
</div>

<figure class="project-figure reveal">
  <img src="{{ '/assets/img/projects/poselingua-6d-pipeline.jpg' | relative_url }}" alt="PoseLingua-6D pipeline: human instruction, LLM prompt extraction, YOLOE detection and segmentation, Any6D pose estimation, 6D pose output" loading="lazy">
  <figcaption data-i18n
     data-en="From human language and vision to 6D pose: instruction → LLM → YOLOE → Any6D → rotation R ∈ SO(3) and translation t ∈ ℝ³."
     data-fr="Du langage humain et de la vision à la pose 6D : instruction → LLM → YOLOE → Any6D → rotation R ∈ SO(3) et translation t ∈ ℝ³."
  >From human language and vision to 6D pose: instruction → LLM → YOLOE → Any6D → rotation R ∈ SO(3) and translation t ∈ ℝ³.</figcaption>
</figure>

<h2 data-i18n data-en="The problem" data-fr="Le problème">The problem</h2>

<p data-i18n
   data-en="Most 6D pose estimators need either a CAD model of the object or training on that exact object. In a real home or warehouse, robots meet new objects all the time, and people describe them in their own words, not with class labels. I wanted a pipeline that starts from what a person actually says."
   data-fr="La plupart des estimateurs de pose 6D exigent soit un modèle CAO de l'objet, soit un entraînement sur cet objet précis. Dans une maison ou un entrepôt réel, les robots rencontrent sans cesse de nouveaux objets, et les gens les décrivent avec leurs propres mots, pas avec des étiquettes de classe. Je voulais un pipeline qui part de ce qu'une personne dit réellement."
>Most 6D pose estimators need either a CAD model of the object or training on that exact object. In a real home or warehouse, robots meet new objects all the time, and people describe them in their own words, not with class labels. I wanted a pipeline that starts from what a person actually says.</p>

<h2 data-i18n data-en="How it works" data-fr="Comment ça marche">How it works</h2>

<ol class="project-steps">
  <li class="reveal">
    <strong data-i18n data-en="Understand the request" data-fr="Comprendre la demande">Understand the request</strong>
    <span data-i18n
          data-en="Llama&nbsp;3.2 reads the human instruction and extracts a short object prompt, e.g. “green can”."
          data-fr="Llama&nbsp;3.2 lit l'instruction humaine et en extrait un court prompt d'objet, par ex. « green can »."
    >Llama&nbsp;3.2 reads the human instruction and extracts a short object prompt, e.g. “green can”.</span>
  </li>
  <li class="reveal">
    <strong data-i18n data-en="Find the object" data-fr="Trouver l'objet">Find the object</strong>
    <span data-i18n
          data-en="YOLOE, a real-time open-vocabulary detector, is used frozen (off the shelf) to return a bounding box and a binary segmentation mask from the RGB image."
          data-fr="YOLOE, un détecteur temps réel à vocabulaire ouvert, est utilisé figé (tel quel) pour renvoyer une boîte englobante et un masque de segmentation binaire à partir de l'image RGB."
    >YOLOE, a real-time open-vocabulary detector, is used frozen (off the shelf) to return a bounding box and a binary segmentation mask from the RGB image.</span>
  </li>
  <li class="reveal">
    <strong data-i18n data-en="Estimate the pose" data-fr="Estimer la pose">Estimate the pose</strong>
    <span data-i18n
          data-en="The mask, the RGB-D scene and the camera intrinsics K feed Any6D, a model-free estimator (CVPR&nbsp;2025), which regresses the rotation and translation of the object."
          data-fr="Le masque, la scène RGB-D et les paramètres intrinsèques K de la caméra alimentent Any6D, un estimateur sans modèle (CVPR&nbsp;2025), qui régresse la rotation et la translation de l'objet."
    >The mask, the RGB-D scene and the camera intrinsics K feed Any6D, a model-free estimator (CVPR&nbsp;2025), which regresses the rotation and translation of the object.</span>
  </li>
  <li class="reveal">
    <strong data-i18n data-en="Grasp" data-fr="Saisir">Grasp</strong>
    <span data-i18n
          data-en="The resulting 6D pose is what a robotic arm needs to plan a grasp on an object it has never seen."
          data-fr="La pose 6D obtenue est ce dont un bras robotique a besoin pour planifier la saisie d'un objet qu'il n'a jamais vu."
    >The resulting 6D pose is what a robotic arm needs to plan a grasp on an object it has never seen.</span>
  </li>
</ol>

<h2 data-i18n data-en="Outcomes" data-fr="Résultats">Outcomes</h2>

<ul class="project-outcomes">
  <li class="reveal" data-i18n
      data-en="<strong>Paper accepted</strong> at the NeurIPS&nbsp;2026 Embodied Spatial Reasoning (ESR) Workshop, with Elisha Komolafe."
      data-fr="<strong>Article accepté</strong> à l'atelier Embodied Spatial Reasoning (ESR) de NeurIPS&nbsp;2026, avec Elisha Komolafe."
  ><strong>Paper accepted</strong> at the NeurIPS&nbsp;2026 Embodied Spatial Reasoning (ESR) Workshop, with Elisha Komolafe.</li>
  <li class="reveal" data-i18n
      data-en="<strong>Research poster</strong> presented at the Deep Learning Indaba 2026 in Nigeria."
      data-fr="<strong>Poster de recherche</strong> présenté au Deep Learning Indaba 2026 au Nigeria."
  ><strong>Research poster</strong> presented at the Deep Learning Indaba 2026 in Nigeria.</li>
  <li class="reveal" data-i18n
      data-en="<strong>Open code</strong>: setup scripts, Docker build for Any6D on NVIDIA GPUs, and my reading notes on every paper behind the pipeline."
      data-fr="<strong>Code ouvert</strong> : scripts d'installation, build Docker d'Any6D sur GPU NVIDIA, et mes notes de lecture sur chaque article à la base du pipeline."
  ><strong>Open code</strong>: setup scripts, Docker build for Any6D on NVIDIA GPUs, and my reading notes on every paper behind the pipeline.</li>
</ul>

<h2 data-i18n data-en="Stack" data-fr="Outils">Stack</h2>

<p class="project-stack">Python · PyTorch · CUDA · OpenCV · Ultralytics YOLOE · Any6D (FoundationPose, SAM2, InstantMesh) · Llama&nbsp;3.2 · Docker · GCP</p>

{% include project_links.liquid %}

<script src="{{ '/assets/js/lang.js' | relative_url }}"></script>
