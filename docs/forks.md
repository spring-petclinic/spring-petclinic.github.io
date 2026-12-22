---
title: Forks & Stacks
seo_title: "All 25 Forks & Tech Stacks | The Spring PetClinic Community"
heading: Spring PetClinic Forks & Implementations
subtitle: The canonical app lives in spring-projects/spring-petclinic. All community implementations are centralized in the spring-petclinic GitHub organization.
description: "Browse all 25 Spring PetClinic implementations: Java, Kotlin, Spring Cloud, Kubernetes, Spring AI, LangChain4j, GraphQL, Angular, Vue, and Flutter."
layout: docs
edit_path: _data/forks.yml
edit_label: "+ Add / Edit a Fork"
last_modified_at: 2026-12-22
---

<section class="docs-toolbar">
  <div class="container">
    <div class="filter-bar" style="margin-bottom: 0;">
      <div class="filter-pills" role="group" aria-label="Filter forks by category">
        <button type="button" class="pill-btn is-active" data-fork-cat="all">All ({{ site.data.forks.items | size }})</button>
        {% for cat in site.data.forks.categories %}
          <button type="button" class="pill-btn" data-fork-cat="{{ cat.id }}">{{ cat.label }}</button>
        {% endfor %}
      </div>
      <div class="filter-controls">
        <label class="sr-only" for="forks-search">Search forks</label>
        <input id="forks-search" class="search-input" type="search" placeholder="Search forks (jOOQ, Vue, AI)...">
      </div>
    </div>
  </div>
</section>

<section class="section docs-section-surface" style="padding: 48px 0 64px;">
  <div class="container">
    {% for cat in site.data.forks.categories %}
      {% assign cat_forks = site.data.forks.items | where: "category", cat.id %}
      <div id="{{ cat.id }}" class="category-section" data-fork-section="{{ cat.id }}">
        <div class="category-head">
          <div>
            <h2>{{ cat.label }}</h2>
            <p class="category-desc">{{ cat.description }}</p>
          </div>
          <span class="category-count" data-section-count>{{ cat_forks | size }} projects</span>
        </div>

        <div class="stack-grid">
          {% for fork in cat_forks %}
            {% include stack-card.html fork=fork context="docs" show_stars=true %}
          {% endfor %}
        </div>
      </div>
    {% endfor %}

    <div id="forks-empty" class="empty-state" style="display: none;">
      No implementations match your current filter. Try clearing the search box or switching category.
    </div>
  </div>
</section>
