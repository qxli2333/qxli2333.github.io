---
layout: archive
title: "Blog"
permalink: /blog/
author_profile: true
---

<p class="ui-hint">原创科普与随笔，同步发布于微信公众号。</p>

{% assign articles = site.blog | sort: "title" %}
<div class="ui-blog-grid">
{% for post in articles %}
  <a class="ui-blog-card ui-card-link" href="{{ post.url | relative_url }}">
    <div class="ui-blog-card__title">{{ post.title | markdownify | remove: "<p>" | remove: "</p>" }}</div>
    <p class="ui-blog-card__excerpt">{{ post.content | strip_html | truncate: 95 }}</p>
    <span class="ui-blog-card__cta">阅读全文 &rarr;</span>
  </a>
{% endfor %}
</div>
