---
layout: story
title: "Presenting my 6D pose poster at the Indaba"
date: 2026-08-28
description: "How I explained, in a few minutes, a pipeline that lets a robot find and grasp an object it has never seen."
categories: research
tags: [poster, 6d-pose, robotics, indaba]
event: "Deep Learning Indaba 2026 · Poster session"
location: "Nigeria"
# Drop the photos in assets/img/blog/2026-indaba-poster/ (name one cover.jpg, e.g. you in front of the poster)
photos: 2026-indaba-poster
links:
  - label: "Project page"
    url: /projects/poselingua-6d/
    icon: fa-solid fa-cube
  - label: "Code"
    url: https://github.com/josue-do-it/lang6d-pose-yoloe
    icon: fa-brands fa-github
---

At the Deep Learning Indaba 2026 I presented the poster of my MSc research at AIMS: **Model-Free Open-Vocabulary 6D Pose Estimation**.

## The idea in one minute

You tell a robot: *"please pick up the green can"*. The robot has never seen this can, and nobody gave it a 3D model. How can it grasp it?

My pipeline does it in three steps:

1. **An LLM (Llama 3.2)** reads the sentence and extracts what to look for: *"green can"*.
2. **YOLOE**, an open-vocabulary detector, finds the object in the image and gives a mask.
3. **Any6D**, a model-free pose estimator, uses the mask and the depth image to compute the 6D pose of the object: its rotation and its position.

With this 6D pose, a robot arm can plan the grasp.

![PoseLingua-6D pipeline](/assets/img/projects/poselingua-6d-pipeline.jpg)

## What the poster session taught me

- Start with the example, not with the equations. When people see "pick up the green can", they get it immediately.
- Each visitor asked about a different part of the pipeline. Their questions gave me new ideas.
- Presenting many times in a row is a good way to find the weak points of your own explanation.

The same work was later accepted as a paper at the NeurIPS 2026 Embodied Spatial Reasoning Workshop.
