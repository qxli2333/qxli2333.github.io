---
layout: archive
title: "Blog"
permalink: /blog/
author_profile: true
lang: en
---

<p class="ui-hint">Popular science essays and astronomy research notes, originally written in Chinese and translated into English by Gemini. Read the <a href="{{ "/zh/blog/" | relative_url }}">Chinese originals</a> (also published on WeChat Official Account 坐镜观天).</p>

{% assign articles = site.blog | sort: "blog_date" | reverse %}
<div class="ui-blog-grid">
{% for post in articles %}
  <a class="ui-blog-card ui-card-link" href="{{ post.url | relative_url }}">
    <div class="ui-blog-card__title">{{ post.title | markdownify | remove: "<p>" | remove: "</p>" }}</div>
    <time class="ui-blog-card__date" datetime="{{ post.blog_date }}">{{ post.blog_date }}</time>
    <p class="ui-blog-card__excerpt">{{ post.content | strip_html | truncate: 150 }}</p>
    <span class="ui-blog-card__cta">Read more &rarr;</span>
  </a>
{% endfor %}
</div>
