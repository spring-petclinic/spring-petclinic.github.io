---
title: Resources
seo_title: "Articles, Benchmarks & Guides | Spring PetClinic Community"
heading: Community Articles, Benchmarks & Guides
subtitle: Verified blog posts, talks, JVM case studies, cloud tutorials, and AI walkthroughs built around Spring PetClinic.
description: Curated community articles, JVM startup and energy benchmarks, Kubernetes tutorials, OpenTelemetry guides, and GenAI tutorials built with Spring PetClinic.
layout: docs
edit_path: _data/resources.yml
edit_label: "+ Submit a Resource"
last_modified_at: 2026-12-22
---

{% assign featured_items = site.data.resources.items | where: "featured", true %}
<section class="featured-strip">
  <div class="container">
    <span class="section-kicker" style="margin-bottom: 0;">Featured Highlights</span>
    <div class="featured-grid">
      {% for item in featured_items %}
        {% assign topic_obj = site.data.resources.topics | where: "id", item.topic | first %}
        <a class="featured-card" href="{{ item.url }}" target="_blank" rel="noopener noreferrer"{% if item.lang != "en" %} hreflang="{{ item.lang }}"{% endif %}>
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
              <span class="badge badge-canonical">{{ topic_obj.label | split: "," | first }}</span>
              <span class="badge badge-year">{{ item.year }}</span>
            </div>
            <div class="featured-card-title">{{ item.title }}</div>
          </div>
          <div class="featured-card-meta">{{ item.source }} · {{ item.author }}</div>
        </a>
      {% endfor %}
    </div>
  </div>
</section>

<section class="docs-toolbar docs-toolbar-sage">
  <div class="container">
    <div class="filter-bar" style="margin-bottom: 0;">
      <div class="filter-pills" role="group" aria-label="Filter resources by topic">
        <button type="button" class="pill-btn is-active" data-res-topic="all">All ({{ site.data.resources.items | size }})</button>
        {% for topic in site.data.resources.topics %}
          <button type="button" class="pill-btn" data-res-topic="{{ topic.id }}">{{ topic.label | split: "," | first }}</button>
        {% endfor %}
      </div>
      <div class="filter-controls">
        <label class="sr-only" for="resources-lang">Filter by language</label>
        <select id="resources-lang" class="select-input">
          <option value="all">All languages</option>
          <option value="en">English (EN)</option>
          <option value="fr">French (FR)</option>
          <option value="de">German (DE)</option>
        </select>
        <label class="sr-only" for="resources-search">Search resources</label>
        <input id="resources-search" class="search-input" type="search" placeholder="Search title, author, source...">
      </div>
    </div>
  </div>
</section>

<section class="section docs-section-surface" style="padding: 48px 0 64px;">
  <div class="container">
    {% for topic in site.data.resources.topics %}
      {% assign topic_items = site.data.resources.items | where: "topic", topic.id | sort: "year" | reverse %}
      <div id="{{ topic.id }}" class="category-section" data-res-section="{{ topic.id }}">
        <div class="category-head">
          <div>
            <h2>{{ topic.label }}</h2>
            <p class="category-desc">{{ topic.description }}</p>
          </div>
          <span class="category-count" data-section-count>{{ topic_items | size }}</span>
        </div>

        <div class="resource-list">
          {% for r in topic_items %}
            {% assign res_search = r.title | append: " " | append: r.author | append: " " | append: r.source | append: " " | append: r.year %}
            <a class="resource-row" href="{{ r.url }}" target="_blank" rel="noopener noreferrer"{% if r.lang != "en" %} hreflang="{{ r.lang }}"{% endif %} data-res-item data-lang="{{ r.lang }}" data-search="{{ res_search | escape }}">
              <div>
                <div class="resource-row-title">{{ r.title }}</div>
                <div class="resource-row-sub">{{ r.author }} · <strong>{{ r.source }}</strong></div>
              </div>
              <div class="resource-row-badges">
                {% if r.lang != "en" %}
                  <span class="badge badge-lang">{{ r.lang }}</span>
                {% endif %}
                <span class="badge badge-year">{{ r.year }}</span>
              </div>
            </a>
          {% endfor %}
        </div>
      </div>
    {% endfor %}

    <div id="resources-empty" class="empty-state" style="display: none;">
      No resources match your current filters. Try switching topic or language.
    </div>
  </div>
</section>
