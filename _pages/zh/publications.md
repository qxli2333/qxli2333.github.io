---
layout: archive
title: "论文发表"
permalink: /zh/publications/
author_profile: true
lang: zh
lang_url: /publications/
---

{% include base_path %}

{% assign first_author_pubs = site.publications_zh | where: "pub_type", "1_first_author" | sort: "date" | reverse %}
{% assign selected_pubs = site.publications_zh | where: "pub_type", "2_selected" | sort: "date" | reverse %}
{% assign other_pubs = site.publications_zh | where: "pub_type", "3_other" | sort: "date" | reverse %}

<div class="ui-stats-grid ui-stats-grid--6">
  <div class="ui-stat-card">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.total }}</span>
    <span class="ui-stat-card__label">论文总数</span>
  </div>
  <div class="ui-stat-card ui-stat-card--accent">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.first_author }}</span>
    <span class="ui-stat-card__label">第一作者</span>
  </div>
  <div class="ui-stat-card">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.selected }}</span>
    <span class="ui-stat-card__label">代表性合作论文</span>
  </div>
  <div class="ui-stat-card">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.total_citations }}</span>
    <span class="ui-stat-card__label">总引用数</span>
  </div>
  <div class="ui-stat-card">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.first_author_citations }}</span>
    <span class="ui-stat-card__label">一作引用数</span>
  </div>
  <div class="ui-stat-card">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.h_index }}</span>
    <span class="ui-stat-card__label">h 指数</span>
  </div>
</div>

<p class="ui-hint">点击任意论文标题或<strong>摘要与图表</strong>，即可查看完整摘要、核心图表及 ADS 链接。</p>

<div class="ui-pills">
  {% if first_author_pubs.size > 0 %}
    <a class="ui-pill" href="#first-author">第一作者 <span class="ui-pill__count">{{ first_author_pubs.size }}</span></a>
  {% endif %}
  {% if selected_pubs.size > 0 %}
    <a class="ui-pill" href="#selected-contributing">代表性合作论文 <span class="ui-pill__count">{{ selected_pubs.size }}</span></a>
  {% endif %}
  {% if other_pubs.size > 0 %}
    <a class="ui-pill" href="#other-contributing">其他合作论文 <span class="ui-pill__count">{{ other_pubs.size }}</span></a>
  {% endif %}
</div>

{% if first_author_pubs.size > 0 %}
<h2 id="first-author">第一作者论文</h2>
{% for post in first_author_pubs %}
  {% include archive-single.html %}
{% endfor %}
{% endif %}

{% if selected_pubs.size > 0 %}
<h2 id="selected-contributing">代表性合作论文</h2>
{% for post in selected_pubs %}
  {% include archive-single.html %}
{% endfor %}
{% endif %}

{% if other_pubs.size > 0 %}
<h2 id="other-contributing">其他合作论文</h2>
{% for post in other_pubs %}
  {% include archive-single.html %}
{% endfor %}
{% endif %}
