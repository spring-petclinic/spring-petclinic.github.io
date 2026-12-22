# The Spring PetClinic Community Website

Source repository for [spring-petclinic.github.io](https://spring-petclinic.github.io), built with Jekyll and hosted on GitHub Pages.

## Local Development

```bash
bundle install
bundle exec jekyll serve --livereload
```

Then open [http://localhost:4000](http://localhost:4000).

## Maintaining Content

### Adding or updating a PetClinic fork
1. Edit [`_data/forks.yml`](_data/forks.yml) and add an entry under `items:` (`name`, `repo`, `category`, `status`, `icon`, `description`, `tags`).
   - `status`: `active`, `help_wanted`, or `legacy` (`legacy` forks appear only on `/docs/forks.html`, not on the homepage).
2. Add the technology logo in `images/stacks/` (SVG preferred, or transparent PNG >= 128x128). Official SVGs are easy to grab from [Devicon](https://devicon.dev/), [SVGL](https://svgl.app/), or [Simple Icons](https://simpleicons.org/). The CSS automatically normalizes every icon inside a 48x48 px badge.
3. The homepage stack explorer, `/docs/forks.html`, JSON-LD structured data, and `/llms.txt` all update automatically from `_data/forks.yml`.

### Adding an article, talk, or benchmark
1. Edit [`_data/resources.yml`](_data/resources.yml) and add an entry under `items:` (`title`, `url`, `author`, `source`, `year`, `topic`, `lang`, `featured`).
2. Entries are automatically grouped by topic and sorted newest-first on `/docs/resources.html`.

### Optional Cookie-Free Analytics (Umami Cloud)
Set `umami_website_id` in [`_config.yml`](_config.yml) with your [Umami Cloud](https://cloud.umami.is) website ID. When left blank, no analytics script is loaded.

## License

Apache License 2.0. Spring, Spring Boot, Spring Framework, Spring Cloud, and Spring AI are trademarks of Broadcom Inc. and/or its subsidiaries.
