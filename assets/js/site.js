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
    var termEasterTimer = null;

    termTabs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (termEasterTimer) {
          clearTimeout(termEasterTimer);
          termEasterTimer = null;
        }
        activeTerm = btn.getAttribute("data-term-tab");
        termTabs.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        termCode.innerHTML = snippets[activeTerm].html;
      });
    });

    // Easter Egg Trigger 4: Hero Terminal Window Dots -> git checkout 2016
    var termDotsBtn = document.getElementById("term-easter-btn");
    if (termDotsBtn) {
      termDotsBtn.addEventListener("click", function () {
        if (termEasterTimer) return;
        termTabs.forEach(function (b) {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        termCode.innerHTML =
          '<span class="prompt">$</span> <span class="cmd">git checkout</span> <span class="arg">2016-vintage</span>\n' +
          '<span class="comment">Note: switching to \'spring-petclinic.github.io@2016\'.</span>\n' +
          '<span class="comment">HEAD is now at 0f1df91 Classic Bootstrap 3 + MDL era</span>\n' +
          '<span class="prompt">#</span> <span class="arg">Launching Time Machine...</span>';
        showEasterToast("git checkout 2016-vintage: launching Time Machine...");
        termEasterTimer = setTimeout(function () {
          termEasterTimer = null;
          window.location.href = timeMachineUrl;
        }, 1250);
      });
    }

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
        src: "/images/architecture-spring-cloud-1024.webp",
        srcset: "/images/architecture-spring-cloud-1024.webp 1024w, /images/architecture-spring-cloud.webp 1998w",
        full: "/images/architecture-spring-cloud.webp",
        alt: "Spring PetClinic Microservices Spring Cloud architecture diagram",
        title: "Spring Cloud mode: IDE, Docker Compose, and Helm (mode=spring-cloud)",
        desc: "Spring Cloud Gateway, Eureka Service Discovery, Spring Cloud Config Server, genai-service with Vector Store & LLM, Spring Boot Admin, Zipkin, Prometheus, and Grafana."
      },
      k8s: {
        src: "/images/architecture-kubernetes-native-1024.webp",
        srcset: "/images/architecture-kubernetes-native-1024.webp 1024w, /images/architecture-kubernetes-native.webp 1998w",
        full: "/images/architecture-kubernetes-native.webp",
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
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        archImg.src = cfg.src;
        archImg.srcset = cfg.srcset;
        archImg.alt = cfg.alt;
        archImg.setAttribute("data-lb-src", cfg.full);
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
    if (lbImg) lbImg.removeAttribute("src");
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

  // 8. Time Machine Easter Eggs (1: 5 clicks on Paw / 2003, 3: DevTools console, 4: Terminal dots)
  var currentScript = document.querySelector("script[data-time-machine-url]");
  var timeMachineUrl = currentScript ? currentScript.getAttribute("data-time-machine-url") : "/time-machine/";
  var easterToast = document.getElementById("easter-toast");
  var toastTimer = null;

  function showEasterToast(msg) {
    if (!easterToast) return;
    easterToast.textContent = msg;
    easterToast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      easterToast.classList.remove("is-visible");
    }, 2200);
  }

  // Trigger 3: DevTools Console Greeting
  if (typeof console !== "undefined" && console.log) {
    console.log(
      "%c Spring PetClinic Community %c 2003 -> 2026 ",
      "background:#6DB33F;color:#fff;font-weight:700;padding:4px 8px;border-radius:4px 0 0 4px;",
      "background:#191E1E;color:#80EA6E;font-weight:600;padding:4px 8px;border-radius:0 4px 4px 0;"
    );
    console.log(
      "Curious developer? See how this site evolved since 2016:\n" +
      "-> " + window.location.origin + timeMachineUrl + "\n" +
      "(Hint: try clicking the terminal window dots or tapping the paw logo 5 times.)"
    );
  }

  // Trigger 1: 5 rapid clicks on the paw logo or the 2003 stat pill
  var isHomePath = window.location.pathname === "/" || window.location.pathname === "/index.html";
  var isTimeMachinePath = window.location.pathname.indexOf("time-machine") !== -1;

  function registerRapidClick(el, preventNav) {
    if (isTimeMachinePath) return;
    var now = Date.now();
    var storeKey = "spc_tm_clicks";
    var clicks = [];
    try {
      clicks = JSON.parse(sessionStorage.getItem(storeKey) || "[]");
    } catch (e) {
      clicks = [];
    }
    clicks = clicks.filter(function (ts) {
      return now - ts < 2500;
    });
    clicks.push(now);
    try {
      sessionStorage.setItem(storeKey, JSON.stringify(clicks));
    } catch (e) {}

    if (clicks.length >= 3 && el) {
      el.classList.remove("paw-pop");
      void el.offsetWidth;
      el.classList.add("paw-pop");
    }

    if (clicks.length === 3) {
      showEasterToast("Time Machine: 2 more clicks...");
    } else if (clicks.length === 4) {
      showEasterToast("Time Machine: 1 more click...");
    } else if (clicks.length >= 5) {
      try {
        sessionStorage.removeItem(storeKey);
      } catch (e) {}
      showEasterToast("Time Machine unlocked!");
      setTimeout(function () {
        window.location.href = timeMachineUrl;
      }, 320);
    }

    return preventNav;
  }

  document.querySelectorAll("[data-easter-paw]").forEach(function (pawImg) {
    pawImg.addEventListener("click", function (e) {
      if (isTimeMachinePath) return;
      if (isHomePath) {
        e.preventDefault();
        e.stopPropagation();
      }
      registerRapidClick(pawImg, isHomePath);
    });
  });

  document.querySelectorAll("[data-easter-2003]").forEach(function (statEl) {
    statEl.style.cursor = "pointer";
    statEl.addEventListener("click", function () {
      registerRapidClick(statEl, false);
    });
  });

  // 9. Interactive Before / After Comparison Slider on /time-machine/
  var compareStage = document.getElementById("compare-stage");
  var compareRange = document.getElementById("compare-range");
  var comparePresets = document.querySelectorAll("[data-compare-preset]");
  if (compareStage && compareRange) {
    function setSplit(pct) {
      var clamped = Math.max(0, Math.min(100, Number(pct)));
      compareStage.style.setProperty("--split", clamped + "%");
      compareRange.value = String(clamped);
      comparePresets.forEach(function (btn) {
        btn.classList.toggle("is-active", Number(btn.getAttribute("data-compare-preset")) === clamped);
      });
    }

    compareRange.addEventListener("input", function () {
      setSplit(compareRange.value);
    });

    comparePresets.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setSplit(btn.getAttribute("data-compare-preset"));
      });
    });
  }
})();
