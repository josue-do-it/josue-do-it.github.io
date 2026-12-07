---
layout: story
title: "How well do LLMs understand Fon? Our workshop at IndabaX Benin"
date: 2026-09-20
description: "We ran a hands-on workshop at IndabaX Benin 2026 to build a small benchmark and test LLMs on Fon, my language."
categories: talks
tags: [indabax, fon, llm, african-languages]
event: "IndabaX Benin 2026"
location: "Cotonou, Benin"
# Drop the photos in assets/img/blog/2026-indabax-benin/ (name one cover.jpg)
photos: 2026-indabax-benin
links:
  - label: "Workshop page"
    url: https://josue-do-it.github.io/fon-worshop-indabaXBenin/
    icon: fa-solid fa-globe
  - label: "Notebooks on GitHub"
    url: https://github.com/josue-do-it/fon-worshop-indabaXBenin
    icon: fa-brands fa-github
  - label: "Slides"
    url: https://docs.google.com/presentation/d/1CZDWfQIueuUopPu3bkKPojmNFB-y3lo59xWnSet9PXQ/edit?usp=sharing
    icon: fa-solid fa-person-chalkboard
---

This year at IndabaX Benin I was not only in the room, I was one of the organisers. I coordinated the technical programme on NLP, generative AI, LLMs and African languages, and I gave a hands-on session with one simple question: **how well do LLMs really understand Fon?**

## Why Fon

Fon (Fongbe) is spoken by millions of people in Benin. It carries the history of the Danxomè kingdom, our proverbs, our songs. But for models like GPT, LLaMA or Qwen, it is a low-resource language. It is tonal, it uses its own letters like ɖ, ŋ, ɛ, ɔ, and the big benchmarks don't test it. So we don't really know what these models can do in Fon, and often they just invent.

## What we did

In 50 minutes, in Cotonou and live online, we built a small benchmark together. Participants tested models on:

- translation between Fon and French/English,
- grammar,
- cultural understanding (proverbs, context),
- tokenization, to see how models cut Fon words,
- error analysis, to understand *why* the model fails.

Everything is open: notebooks, slides and the workshop page are linked below.

## What I learned

- You don't need a huge dataset to start. A small, well-designed benchmark already tells you a lot.
- If we, African researchers, don't evaluate models on our languages, nobody will do it for us.
- Organising is real work. Preparing the content, the logistics and the online session at the same time taught me a lot.

Thanks to the IndabaX Benin team and to everyone who joined. Let's keep going with Fon.
