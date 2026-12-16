---
permalink: /
title: "About Me"
excerpt: "Qinxun Li — Ph.D. candidate in observational cosmology at the University of Utah."
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

Hello! My name is **Qinxun Li (李秦埙)**. I am a Ph.D. candidate in the Department of Physics and Astronomy at the [University of Utah](https://www.utah.edu/), working with [Prof. Kyle Dawson](https://faculty.utah.edu/u6000137-Kyle_Dawson/hm/index.hml) on **observational cosmology**.

In observational cosmology, I primarily work in the [Dark Energy Spectroscopic Instrument (DESI)](https://www.desi.lbl.gov) collaboration. My research focuses on probing dark energy properties and cosmological parameters with **Baryon Acoustic Oscillations (BAO)**, a standard ruler in the large-scale structure of the Universe. I am also interested in other cosmological probes including **redshift-space distortions (RSD)** and **weak gravitational lensing**.

<div class="ui-callout">
  <div class="ui-callout__icon" aria-hidden="true"><i class="fas fa-star"></i></div>
  <div class="ui-callout__body">
    <span class="ui-callout__eyebrow">Leadership Highlight</span>
    Since 2026, I have served as <strong>Co-lead of the DESI BAO Topical Group</strong> for the DR3 analysis.
  </div>
</div>

Before joining the Ph.D. program at Utah, I received my B.S. in Astronomy from the [University of Science and Technology of China (USTC)](https://astro.ustc.edu.cn/main.htm), where my undergraduate thesis focused on galaxy-galaxy lensing of subhalos.

<div class="ui-stats-grid">
  <div class="ui-stat-card">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.total }}</span>
    <span class="ui-stat-card__label">Publications</span>
  </div>
  <div class="ui-stat-card ui-stat-card--accent">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.first_author }}</span>
    <span class="ui-stat-card__label">First-Author</span>
  </div>
  <div class="ui-stat-card">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.total_citations }}</span>
    <span class="ui-stat-card__label">Citations</span>
  </div>
  <div class="ui-stat-card">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.h_index }}</span>
    <span class="ui-stat-card__label">h-index</span>
  </div>
</div>

<div class="ui-actions">
  <a class="ui-btn ui-btn--primary" href="/publications/"><i class="fas fa-book-open" aria-hidden="true"></i> Publications</a>
  <a class="ui-btn" href="/research/"><i class="fas fa-compass" aria-hidden="true"></i> Research Topics</a>
  <a class="ui-btn" href="/files/CV.pdf"><i class="fas fa-file-pdf" aria-hidden="true"></i> Download CV</a>
</div>

<div class="ui-section-head">
  <h2>Research Focus</h2>
  <a class="ui-section-head__more" href="/research/">All topics &rarr;</a>
</div>

<div class="ui-focus-grid">
  <a class="ui-focus-card ui-card-link" href="/research/bao/">
    <span class="ui-focus-card__tag">DESI &amp; LSS</span>
    <div class="ui-focus-card__title">Cosmology with BAO</div>
    <p class="ui-focus-card__desc">Measuring cosmic expansion history and dark energy using Baryon Acoustic Oscillations in DESI.</p>
  </a>
  <a class="ui-focus-card ui-card-link" href="/research/weak-lensing/">
    <span class="ui-focus-card__tag">Dark Matter</span>
    <div class="ui-focus-card__title">Weak Gravitational Lensing</div>
    <p class="ui-focus-card__desc">Weighing invisible dark matter halos and calibrating mass scaling relations with shear surveys.</p>
  </a>
  <a class="ui-focus-card ui-card-link" href="/research/galaxy-evolution/">
    <span class="ui-focus-card__tag">AGN &amp; Halos</span>
    <div class="ui-focus-card__title">Black Hole &amp; Galaxy Evolution</div>
    <p class="ui-focus-card__desc">Connecting supermassive black holes, host galaxies, and their surrounding dark matter halos.</p>
  </a>
</div>

{% assign featured_pubs = site.publications | where: "pub_type", "1_first_author" | sort: "date" | reverse %}
{% if featured_pubs.size > 0 %}
<div class="ui-section-head">
  <h2>First-Author Highlights</h2>
  <a class="ui-section-head__more" href="/publications/">All {{ site.data.pub_stats.total }} papers &rarr;</a>
</div>

<ul class="ui-compact-list">
  {% for post in featured_pubs limit:3 %}
  <li class="ui-compact-item">
    <div class="ui-compact-item__main">
      <a class="ui-compact-item__title" href="{{ post.url }}">{{ post.title | markdownify | remove: "<p>" | remove: "</p>" }}</a>
      {% if post.venue %}<span class="ui-compact-item__meta">{{ post.venue }}</span>{% endif %}
    </div>
    {% if post.date %}<span class="ui-compact-item__date">{{ post.date | date: "%Y" }}</span>{% endif %}
  </li>
  {% endfor %}
</ul>
{% endif %}

{% assign recent_talks = site.talks | sort: "date" | reverse %}
{% if recent_talks.size > 0 %}
<div class="ui-section-head">
  <h2>Recent Talks</h2>
  <a class="ui-section-head__more" href="/talks/">All talks &rarr;</a>
</div>

<ul class="ui-compact-list">
  {% for post in recent_talks limit:4 %}
  <li class="ui-compact-item">
    <div class="ui-compact-item__main">
      <a class="ui-compact-item__title" href="{{ post.url }}">{{ post.title | markdownify | remove: "<p>" | remove: "</p>" }}</a>
      {% if post.venue %}<span class="ui-compact-item__meta">{{ post.venue }}{% if post.location %} &middot; {{ post.location }}{% endif %}</span>{% endif %}
    </div>
    {% if post.date %}
      <span class="ui-compact-item__date">
        {% if post.date_precision == 'month' %}{{ post.date | date: "%b %Y" }}{% else %}{{ post.date | date: "%b %Y" }}{% endif %}
      </span>
    {% endif %}
  </li>
  {% endfor %}
</ul>
{% endif %}
