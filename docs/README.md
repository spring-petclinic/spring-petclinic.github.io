---
title: Documentation
seo_title: "Documentation & Contribute | The Spring PetClinic Community"
heading: Spring PetClinic Documentation
subtitle: Explore all community implementations, browse curated technical articles, or contribute your own PetClinic fork.
description: "Documentation hub for the Spring PetClinic Community: complete forks catalog, curated technical articles, and contribution guide."
layout: docs
permalink: /docs/
edit_path: docs/README.md
last_modified_at: 2026-12-22
---

<section class="section" style="padding: 48px 0 64px;">
  <div class="container">
    <div class="hub-grid">
      <a class="hub-card" href="{{ '/docs/forks.html' | relative_url }}">
        <div>
          <span class="section-kicker">{{ site.data.forks.items | size }} Repositories</span>
          <h2>All Forks &amp; Stacks</h2>
          <p style="margin-top: 8px;">Browse every Spring PetClinic implementation grouped by domain: Core &amp; Languages, Microservices &amp; Cloud, GenAI, API &amp; Persistence, and Web/Mobile/TUI frontends.</p>
        </div>
        <span class="hub-link">Browse all forks →</span>
      </a>

      <a class="hub-card" href="{{ '/docs/resources.html' | relative_url }}">
        <div>
          <span class="section-kicker">{{ site.data.resources.items | size }} Verified Links</span>
          <h2>Articles, Benchmarks &amp; Guides</h2>
          <p style="margin-top: 8px;">Read blog posts, JVM startup &amp; energy studies, Kubernetes deployment tutorials, OpenTelemetry guides, and GenAI walkthroughs.</p>
        </div>
        <span class="hub-link">Explore resources →</span>
      </a>
    </div>

    <div class="prose">
      <h2>How to Contribute</h2>
      <p>The Spring PetClinic Community is open to everyone under the Apache 2.0 license. There are three simple ways to participate:</p>

      <h3>1. Propose a New Stack or Reference Your Fork</h3>
      <p>Built a Spring PetClinic variant using a new framework, persistence engine, language, or frontend? Start by sharing it in <a href="{{ site.discussions_url }}" target="_blank" rel="noopener noreferrer">GitHub Discussions</a> (use <strong>Show and tell</strong> for an existing repository or <strong>Ideas</strong> to propose a new stack). Once discussed, open a pull request adding an entry to <a href="https://github.com/spring-petclinic/spring-petclinic.github.io/blob/master/_data/forks.yml" target="_blank" rel="noopener noreferrer"><code>_data/forks.yml</code></a> (with an optional SVG or transparent PNG icon in <code>images/stacks/</code>).</p>

      <h3>2. Help Refresh an Existing Fork</h3>
      <p>Several community forks marked <strong>Help wanted</strong> in the <a href="{{ '/docs/forks.html' | relative_url }}">forks catalog</a> are looking for pull requests to upgrade dependencies or adopt newer Spring Boot releases.</p>

      <h3>3. Share an Article, Talk, or Benchmark</h3>
      <p>Published a tutorial, video, or performance study using PetClinic? Add your link to <a href="https://github.com/spring-petclinic/spring-petclinic.github.io/blob/master/_data/resources.yml" target="_blank" rel="noopener noreferrer"><code>_data/resources.yml</code></a> via a pull request.</p>
    </div>
  </div>
</section>
