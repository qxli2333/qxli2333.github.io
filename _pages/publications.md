---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
---

{% include base_path %}

{% assign first_author_pubs = site.publications | where: "pub_type", "1_first_author" | sort: "date" | reverse %}
{% assign selected_pubs = site.publications | where: "pub_type", "2_selected" | sort: "date" | reverse %}
{% assign other_pubs = site.publications | where: "pub_type", "3_other" | sort: "date" | reverse %}

<div class="ui-stats-grid ui-stats-grid--6">
  <div class="ui-stat-card">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.total }}</span>
    <span class="ui-stat-card__label">Total Papers</span>
  </div>
  <div class="ui-stat-card ui-stat-card--accent">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.first_author }}</span>
    <span class="ui-stat-card__label">First-Author</span>
  </div>
  <div class="ui-stat-card">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.selected }}</span>
    <span class="ui-stat-card__label">Selected Contributing</span>
  </div>
  <div class="ui-stat-card">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.total_citations }}</span>
    <span class="ui-stat-card__label">Total Citations</span>
  </div>
  <div class="ui-stat-card">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.first_author_citations }}</span>
    <span class="ui-stat-card__label">First-Author Citations</span>
  </div>
  <div class="ui-stat-card">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.h_index }}</span>
    <span class="ui-stat-card__label">h-index</span>
  </div>
</div>

<p class="ui-hint">Click any paper title or <strong>Abstract &amp; Figures</strong> to view the full abstract, key figures, and ADS link.</p>

<div class="ui-pills">
  {% if first_author_pubs.size > 0 %}
    <a class="ui-pill" href="#first-author">First-Author <span class="ui-pill__count">{{ first_author_pubs.size }}</span></a>
  {% endif %}
  {% if selected_pubs.size > 0 %}
    <a class="ui-pill" href="#selected-contributing">Selected Contributing <span class="ui-pill__count">{{ selected_pubs.size }}</span></a>
  {% endif %}
  {% if other_pubs.size > 0 %}
    <a class="ui-pill" href="#other-contributing">Other Contributing <span class="ui-pill__count">{{ other_pubs.size }}</span></a>
  {% endif %}
</div>

{% if first_author_pubs.size > 0 %}
<h2 id="first-author">First-Author Publications</h2>
{% for post in first_author_pubs %}
  {% include archive-single.html %}
{% endfor %}
{% endif %}

{% if selected_pubs.size > 0 %}
<h2 id="selected-contributing">Selected Contributing Publications</h2>
{% for post in selected_pubs %}
  {% include archive-single.html %}
{% endfor %}
{% endif %}

{% if other_pubs.size > 0 %}
<h2 id="other-contributing">Other Contributing Publications</h2>
{% for post in other_pubs %}
  {% include archive-single.html %}
{% endfor %}
{% endif %}
