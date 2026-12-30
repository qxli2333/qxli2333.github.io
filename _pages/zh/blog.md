---
layout: archive
title: "博客"
permalink: /zh/blog/
author_profile: true
lang: zh
lang_url: /blog/
---

<p class="ui-hint">原创科普与随笔，同步发布于微信公众号“坐镜观天”。</p>

{% assign articles = site.blog_zh | sort: "blog_date" | reverse %}
<div class="ui-blog-grid">
{% for post in articles %}
  <a class="ui-blog-card ui-card-link" href="{{ post.url | relative_url }}">
    <div class="ui-blog-card__title">{{ post.title | markdownify | remove: "<p>" | remove: "</p>" }}</div>
    <time class="ui-blog-card__date" datetime="{{ post.blog_date }}">{{ post.blog_date }}</time>
    <p class="ui-blog-card__excerpt">{{ post.content | strip_html | truncate: 95 }}</p>
    <span class="ui-blog-card__cta">阅读全文 &rarr;</span>
  </a>
{% endfor %}
</div>
