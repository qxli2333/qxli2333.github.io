---
permalink: /zh/
title: "关于我"
excerpt: "李秦埙——犹他大学物理与天文系观测宇宙学方向博士候选人。"
author_profile: true
lang: zh
lang_url: /
---

你好！我是**李秦埙（Qinxun Li）**，目前是[犹他大学（University of Utah）](https://www.utah.edu/)物理与天文系博士候选人，师从 [Kyle Dawson 教授](https://faculty.utah.edu/u6000137-Kyle_Dawson/hm/index.hml)，主要从事**观测宇宙学**研究。

在观测宇宙学领域，我主要参与[暗能量光谱仪（DESI）](https://www.desi.lbl.gov)国际合作项目，利用宇宙大尺度结构中的标准尺——**重子声学振荡（BAO）**来探索暗能量性质并限制宇宙学参数。此外，我也关注**红移空间畸变（RSD）**和**弱引力透镜**等其他宇宙学探针。

<div class="ui-callout">
  <div class="ui-callout__icon" aria-hidden="true"><i class="fas fa-star"></i></div>
  <div class="ui-callout__body">
    <span class="ui-callout__eyebrow">学术任职</span>
    自 2026 年起，担任 <strong>DESI DR3 重子声学振荡（BAO）专题组联合负责人（Co-lead）</strong>。
  </div>
</div>

赴犹他大学攻读博士学位之前，我于[中国科学技术大学（USTC）](https://astro.ustc.edu.cn/main.htm)获得天文学学士学位，本科毕业论文主要研究基于星系-星系引力透镜的子暗晕质量限制。

<div class="ui-stats-grid">
  <div class="ui-stat-card">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.total }}</span>
    <span class="ui-stat-card__label">发表论文</span>
  </div>
  <div class="ui-stat-card ui-stat-card--accent">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.first_author }}</span>
    <span class="ui-stat-card__label">第一作者</span>
  </div>
  <div class="ui-stat-card">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.total_citations }}</span>
    <span class="ui-stat-card__label">总引用数</span>
  </div>
  <div class="ui-stat-card">
    <span class="ui-stat-card__value">{{ site.data.pub_stats.h_index }}</span>
    <span class="ui-stat-card__label">h 指数</span>
  </div>
</div>

<div class="ui-actions">
  <a class="ui-btn ui-btn--primary" href="/zh/publications/"><i class="fas fa-book-open" aria-hidden="true"></i> 论文发表</a>
  <a class="ui-btn" href="/zh/research/"><i class="fas fa-compass" aria-hidden="true"></i> 研究方向</a>
  <a class="ui-btn" href="/files/CV.pdf"><i class="fas fa-file-pdf" aria-hidden="true"></i> 下载简历</a>
</div>

<div class="ui-section-head">
  <h2>研究方向</h2>
  <a class="ui-section-head__more" href="/zh/research/">查看全部 &rarr;</a>
</div>

<div class="ui-focus-grid">
  <a class="ui-focus-card ui-card-link" href="/zh/research/bao/">
    <span class="ui-focus-card__tag">DESI 与大尺度结构</span>
    <div class="ui-focus-card__title">重子声学振荡宇宙学</div>
    <p class="ui-focus-card__desc">利用 DESI 巡天的重子声学振荡（BAO）精确测量宇宙膨胀历史与暗能量性质。</p>
  </a>
  <a class="ui-focus-card ui-card-link" href="/zh/research/weak-lensing/">
    <span class="ui-focus-card__tag">暗物质</span>
    <div class="ui-focus-card__title">弱引力透镜</div>
    <p class="ui-focus-card__desc">借助星系剪切巡天称量不可见的暗物质晕，并标定暗晕质量定标关系。</p>
  </a>
  <a class="ui-focus-card ui-card-link" href="/zh/research/galaxy-evolution/">
    <span class="ui-focus-card__tag">AGN 与暗晕</span>
    <div class="ui-focus-card__title">黑洞与星系演化</div>
    <p class="ui-focus-card__desc">揭示超大质量黑洞、宿主星系及其周围暗物质晕之间的协同演化联系。</p>
  </a>
</div>

{% assign featured_pubs = site.publications_zh | where: "pub_type", "1_first_author" | sort: "date" | reverse %}
{% if featured_pubs.size > 0 %}
<div class="ui-section-head">
  <h2>第一作者论文精选</h2>
  <a class="ui-section-head__more" href="/zh/publications/">全部 {{ site.data.pub_stats.total }} 篇论文 &rarr;</a>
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

{% assign recent_talks = site.talks_zh | sort: "date" | reverse %}
{% if recent_talks.size > 0 %}
<div class="ui-section-head">
  <h2>近期学术报告</h2>
  <a class="ui-section-head__more" href="/zh/talks/">全部报告 &rarr;</a>
</div>

<ul class="ui-compact-list">
  {% for post in recent_talks limit:4 %}
  <li class="ui-compact-item">
    <div class="ui-compact-item__main">
      <a class="ui-compact-item__title" href="{{ post.url }}">{{ post.title | markdownify | remove: "<p>" | remove: "</p>" }}</a>
      {% if post.venue %}<span class="ui-compact-item__meta">{{ post.venue }}{% if post.location %} &middot; {{ post.location }}{% endif %}</span>{% endif %}
    </div>
    {% if post.date %}
      <span class="ui-compact-item__date">{{ post.date | date: "%Y年%-m月" }}</span>
    {% endif %}
  </li>
  {% endfor %}
</ul>
{% endif %}
