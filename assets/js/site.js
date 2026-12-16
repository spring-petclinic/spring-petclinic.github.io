(function () {
  "use strict";

  // 1. Mobile navigation toggle
  var navToggle = document.getElementById("nav-toggle");
  var mobileMenu = document.getElementById("mobile-menu");
  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", function () {
      var open = mobileMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
  }

  // 2. Hero Quick-Start Terminal Tabs & Copy button
  var termCode = document.getElementById("quickstart-code");
  var copyBtn = document.getElementById("quickstart-copy");
  var termTabs = document.querySelectorAll("[data-term-tab]");
  if (termCode && termTabs.length) {
    var snippets = {
      boot: {
        html:
          '<span class="prompt">$</span> <span class="cmd">git clone</span> https://github.com/spring-projects/spring-petclinic.git\n' +
          '<span class="prompt">$</span> <span class="cmd">cd</span> spring-petclinic\n' +
          '<span class="prompt">$</span> <span class="cmd">./mvnw</span> <span class="arg">spring-boot:run</span>\n' +
          '<span class="comment"># Open http://localhost:8080</span>',
        raw: "git clone https://github.com/spring-projects/spring-petclinic.git && cd spring-petclinic && ./mvnw spring-boot:run"
      },
      docker: {
        html:
          '<span class="prompt">$</span> <span class="cmd">docker run</span> <span class="arg">-p 8080:8080</span> springcommunity/spring-petclinic\n' +
          '<span class="comment"># Pulls official community image from Docker Hub</span>\n' +
          '<span class="comment"># Open http://localhost:8080</span>',
        raw: "docker run -p 8080:8080 springcommunity/spring-petclinic"
      },
      k8s: {
        html:
          '<span class="prompt">$</span> <span class="cmd">git clone</span> https://github.com/spring-petclinic/spring-petclinic-microservices.git\n' +
          '<span class="prompt">$</span> <span class="cmd">cd</span> spring-petclinic-microservices\n' +
          '<span class="prompt">$</span> <span class="cmd">helm install</span> <span class="arg">petclinic ./charts/petclinic</span>\n' +
          '<span class="comment"># Or run locally with: docker compose up</span>',
        raw: "git clone https://github.com/spring-petclinic/spring-petclinic-microservices.git && cd spring-petclinic-microservices && helm install petclinic ./charts/petclinic"
      }
    };
    var activeTerm = "boot";

    termTabs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeTerm = btn.getAttribute("data-term-tab");
        termTabs.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        termCode.innerHTML = snippets[activeTerm].html;
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var text = snippets[activeTerm].raw;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).catch(function () {});
        }
        copyBtn.textContent = "Copied";
        setTimeout(function () {
          copyBtn.textContent = "Copy";
        }, 1500);
      });
    }
  }

  // 3. Homepage Stack Category Filter (default: Highlights 9)
  var homeFilters = document.querySelectorAll("[data-home-cat]");
  var homeCards = document.querySelectorAll("[data-home-stack]");
  var homeCount = document.getElementById("home-stack-count");
  if (homeFilters.length && homeCards.length) {
    homeFilters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cat = btn.getAttribute("data-home-cat");
        homeFilters.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        var visible = 0;
        homeCards.forEach(function (card) {
          var cardCat = card.getAttribute("data-home-stack");
          var isFeatured = card.getAttribute("data-featured") === "true";
          var show =
            cat === "highlights"
              ? isFeatured
              : cat === "all" || cardCat === cat;
          card.style.display = show ? "" : "none";
          if (show) visible++;
        });
        if (homeCount) {
          homeCount.textContent =
            cat === "highlights"
              ? visible + " highlighted stacks"
              : cat === "all"
                ? visible + " active & community forks"
                : visible + " implementations in this category";
        }
      });
    });
  }

  // 4. Architecture Diagram Tabs
  var archTabs = document.querySelectorAll("[data-arch-mode]");
  var archImg = document.getElementById("arch-diagram-img");
  var archTitle = document.getElementById("arch-diagram-title");
  if (archTabs.length && archImg) {
    var modes = {
      cloud: {
        src: "/images/architecture-spring-cloud.png",
        alt: "Spring PetClinic Microservices Spring Cloud architecture diagram",
        title: "Spring Cloud mode: IDE, Docker Compose, and Helm (mode=spring-cloud)",
        desc: "Spring Cloud Gateway, Eureka Service Discovery, Spring Cloud Config Server, genai-service with Vector Store & LLM, Spring Boot Admin, Zipkin, Prometheus, and Grafana."
      },
      k8s: {
        src: "/images/architecture-kubernetes-native.png",
        alt: "Spring PetClinic Microservices Kubernetes-native architecture diagram",
        title: "Kubernetes-native mode: Helm chart default (mode=kubernetes-native)",
        desc: "Kubernetes Ingress, Services + DNS (SimpleDiscoveryClient), mounted ConfigMaps generated by Helm, genai-service with Vector Store & LLM, and full observability."
      }
    };

    archTabs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-arch-mode");
        var cfg = modes[key];
        if (!cfg) return;
        archTabs.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        archImg.src = cfg.src;
        archImg.alt = cfg.alt;
        archImg.setAttribute("data-lb-title", cfg.title);
        archImg.setAttribute("data-lb-desc", cfg.desc);
        if (archTitle) archTitle.textContent = cfg.title;
      });
    });
  }

  // 5. Lightbox Modal (Architecture Diagrams + Bento Screenshots)
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightbox-img");
  var lbTitle = document.getElementById("lightbox-title");
  var lbDesc = document.getElementById("lightbox-desc");
  var lbLink = document.getElementById("lightbox-link");
  var lbBody = document.getElementById("lightbox-body");
  var lbClose = document.getElementById("lightbox-close");

  function openLightbox(el) {
    if (!lightbox || !lbImg) return;
    lbImg.src = el.getAttribute("data-lb-src") || el.getAttribute("src");
    lbImg.alt = el.getAttribute("alt") || "";
    if (lbTitle) lbTitle.textContent = el.getAttribute("data-lb-title") || el.getAttribute("alt") || "";
    if (lbDesc) lbDesc.textContent = el.getAttribute("data-lb-desc") || "";
    var repo = el.getAttribute("data-lb-repo");
    if (lbLink) {
      if (repo) {
        lbLink.href = "https://github.com/" + repo;
        lbLink.textContent = "github.com/" + repo + " ->";
        lbLink.style.display = "";
      } else {
        lbLink.style.display = "none";
      }
    }
    if (lbBody) {
      lbBody.classList.toggle("is-dark", el.getAttribute("data-lb-dark") === "true");
    }
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-lightbox]").forEach(function (el) {
    el.addEventListener("click", function () {
      openLightbox(el);
    });
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  // 6. /docs/forks.html Filter + Live Search
  var forkPills = document.querySelectorAll("[data-fork-cat]");
  var forkSearch = document.getElementById("forks-search");
  var forkSections = document.querySelectorAll("[data-fork-section]");
  var forkEmpty = document.getElementById("forks-empty");
  if (forkSections.length) {
    var activeForkCat = "all";

    function filterForks() {
      var q = forkSearch ? forkSearch.value.toLowerCase().trim() : "";
      var totalVisible = 0;

      forkSections.forEach(function (sec) {
        var secCat = sec.getAttribute("data-fork-section");
        var catMatches = activeForkCat === "all" || secCat === activeForkCat;
        var secVisible = 0;

        sec.querySelectorAll("[data-fork-item]").forEach(function (item) {
          var hay = (item.getAttribute("data-search") || "").toLowerCase();
          var show = catMatches && (!q || hay.indexOf(q) !== -1);
          item.style.display = show ? "" : "none";
          if (show) secVisible++;
        });

        sec.style.display = secVisible > 0 ? "" : "none";
        var countEl = sec.querySelector("[data-section-count]");
        if (countEl) countEl.textContent = secVisible + (secVisible === 1 ? " project" : " projects");
        totalVisible += secVisible;
      });

      if (forkEmpty) forkEmpty.style.display = totalVisible === 0 ? "" : "none";
    }

    forkPills.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeForkCat = btn.getAttribute("data-fork-cat");
        forkPills.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        filterForks();
      });
    });

    if (forkSearch) forkSearch.addEventListener("input", filterForks);
  }

  // 7. /docs/resources.html Topic + Language + Search Filter
  var resPills = document.querySelectorAll("[data-res-topic]");
  var resLang = document.getElementById("resources-lang");
  var resSearch = document.getElementById("resources-search");
  var resSections = document.querySelectorAll("[data-res-section]");
  var resEmpty = document.getElementById("resources-empty");
  if (resSections.length) {
    var activeTopic = "all";

    function filterResources() {
      var lang = resLang ? resLang.value : "all";
      var q = resSearch ? resSearch.value.toLowerCase().trim() : "";
      var totalVisible = 0;

      resSections.forEach(function (sec) {
        var secTopic = sec.getAttribute("data-res-section");
        var topicMatches = activeTopic === "all" || secTopic === activeTopic;
        var secVisible = 0;

        sec.querySelectorAll("[data-res-item]").forEach(function (item) {
          var itemLang = item.getAttribute("data-lang") || "en";
          var hay = (item.getAttribute("data-search") || "").toLowerCase();
          var show = topicMatches && (lang === "all" || itemLang === lang) && (!q || hay.indexOf(q) !== -1);
          item.style.display = show ? "" : "none";
          if (show) secVisible++;
        });

        sec.style.display = secVisible > 0 ? "" : "none";
        var countEl = sec.querySelector("[data-section-count]");
        if (countEl) countEl.textContent = String(secVisible);
        totalVisible += secVisible;
      });

      if (resEmpty) resEmpty.style.display = totalVisible === 0 ? "" : "none";
    }

    resPills.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeTopic = btn.getAttribute("data-res-topic");
        resPills.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        filterResources();
      });
    });

    if (resLang) resLang.addEventListener("change", filterResources);
    if (resSearch) resSearch.addEventListener("input", filterResources);
  }
})();
