/* =========================================================
   V2G 城市地下能源枢纽 — 交互脚本
   无依赖，原生 JS。所有动画都遵循 prefers-reduced-motion。
   ========================================================= */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. 顶部导航：滚动变实 / 是否吸顶 ---------- */
  var header = document.getElementById("siteHeader");
  var nav = document.getElementById("nav");
  var navToggle = document.getElementById("navToggle");

  function onScroll() {
    if (window.scrollY > 24) {
      header.classList.add("is-stuck");
    } else {
      header.classList.remove("is-stuck");
    }
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- 2. 移动端菜单 ---------- */
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
    });

    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- 3. 滚动进场 ---------- */
  var reveals = document.querySelectorAll(".reveal");

  function revealAll() {
    Array.prototype.forEach.call(reveals, function (el) {
      el.classList.add("is-in");
    });
  }

  // 兜底：把进入视口的元素直接点亮（不依赖 IntersectionObserver）
  function revealInView() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    Array.prototype.forEach.call(reveals, function (el) {
      if (el.classList.contains("is-in")) return;
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.94 && r.bottom > 0) el.classList.add("is-in");
    });
  }

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealAll();
  } else {
    var ioFired = false;
    var revealObserver = new IntersectionObserver(
      function (entries) {
        ioFired = true;
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    Array.prototype.forEach.call(reveals, function (el) {
      revealObserver.observe(el);
    });

    // 兜底一：滚动 / 锚点跳转时手动点亮（用 rAF 节流）
    var ticking = false;
    function onRevealScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        revealInView();
        ticking = false;
      });
    }
    window.addEventListener("scroll", onRevealScroll, { passive: true });
    window.addEventListener("resize", onRevealScroll, { passive: true });
    window.addEventListener("hashchange", onRevealScroll);

    setTimeout(function () {
      revealInView();
      // 兜底二：观察器若始终没有回调（极少数环境），直接全部显示，避免页面空白
      if (!ioFired) revealAll();
    }, 900);
  }

  /* ---------- 4. 数字滚动 ---------- */
  var counters = document.querySelectorAll(".count");

  function runCounter(el) {
    // 直接读页面上显示的数字，改 HTML 里的数字就够了
    var target = parseFloat(el.textContent.replace(/[^\d.]/g, ""));
    if (isNaN(target)) return;
    if (reduceMotion) {
      el.textContent = String(target);
      return;
    }
    el.textContent = "0";
    var duration = 1300;
    var start = null;
    var done = false;

    // 兜底：若 rAF 被节流（如后台标签页），确保最终落在真实值
    setTimeout(function () {
      if (!done) el.textContent = String(target);
    }, duration + 600);

    function step(ts) {
      if (start === null) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      // easeOutCubic
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(step);
      else {
        done = true;
        el.textContent = String(target);
      }
    }
    requestAnimationFrame(step);
  }

  if (counters.length) {
    if (!("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(counters, runCounter);
    } else {
      var countObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              runCounter(entry.target);
              countObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.6 }
      );
      Array.prototype.forEach.call(counters, function (el) {
        countObserver.observe(el);
      });
    }
  }

  /* ---------- 5. 情景切换 ---------- */
  var SCENARIOS = {
    low:  { slots: 200, ratio: 15, power: 3, hours: 2, agg: 90 },
    base: { slots: 300, ratio: 25, power: 5, hours: 3, agg: 375 },
    high: { slots: 400, ratio: 35, power: 7, hours: 4, agg: 980 }
  };

  var tabs = document.querySelectorAll(".tab");
  var aggEl = document.getElementById("aggValue");
  var capCols = document.querySelectorAll(".cap-row");
  var valMap = {
    slots: "valSlots",
    ratio: "valRatio",
    power: "valPower",
    hours: "valHours"
  };

  function animateNumber(el, from, to) {
    if (reduceMotion || from === to) {
      el.textContent = String(to);
      return;
    }
    var duration = 520;
    var start = null;
    var done = false;

    setTimeout(function () {
      if (!done) el.textContent = String(to);
    }, duration + 400);

    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(from + (to - from) * eased));
      if (p < 1) requestAnimationFrame(step);
      else {
        done = true;
        el.textContent = String(to);
      }
    }
    requestAnimationFrame(step);
  }

  function renderScenario(key) {
    var data = SCENARIOS[key];
    if (!data) return;

    if (aggEl) {
      animateNumber(aggEl, parseInt(aggEl.textContent, 10) || 0, data.agg);
    }

    Object.keys(valMap).forEach(function (k) {
      var el = document.getElementById(valMap[k]);
      if (el) animateNumber(el, parseInt(el.textContent, 10) || 0, data[k]);
    });

    Array.prototype.forEach.call(capCols, function (col) {
      col.classList.toggle("is-active", col.getAttribute("data-cap") === key);
    });
  }

  Array.prototype.forEach.call(tabs, function (tab) {
    tab.addEventListener("click", function () {
      Array.prototype.forEach.call(tabs, function (t) {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderScenario(tab.getAttribute("data-scenario"));
    });
  });

  // 初次进入视口时再跑一次，保证条形图有生长动画
  var scenarioBlock = document.querySelector(".scenario");
  if (scenarioBlock) {
    if (!("IntersectionObserver" in window)) {
      renderScenario("base");
    } else {
      var scObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              renderScenario("base");
              scObserver.disconnect();
            }
          });
        },
        { threshold: 0.35 }
      );
      scObserver.observe(scenarioBlock);
    }
  }


  /* ---------- 7. 三维模型的 file:// 提示 ---------- */
  // 浏览器出于安全限制，本地双击打开（file://）时不允许加载 ES 模块
  if (location.protocol === "file:") {
    var vLoading = document.getElementById("viewerLoading");
    var vError = document.getElementById("viewerError");
    if (vLoading) vLoading.remove();
    if (vError) {
      vError.hidden = false;
      var p = vError.querySelector("p");
      if (p) {
        p.innerHTML =
          "本地直接双击打开时，浏览器不允许加载 3D 模块。<br />" +
          "请用 VS Code 的 Live Preview 打开（http://127.0.0.1:…），" +
          "或直接访问线上版本，模型就会正常显示。";
      }
    }
    var canvasBox = document.getElementById("viewerCanvas");
    if (canvasBox) canvasBox.style.display = "none";
  }

  /* ---------- 6. 导航高亮当前区块 ---------- */
  var sections = document.querySelectorAll("section[id]");
  var navLinks = document.querySelectorAll(".nav a");

  function setActive(id) {
    Array.prototype.forEach.call(navLinks, function (a) {
      a.classList.toggle("is-active", a.getAttribute("href") === "#" + id);
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    Array.prototype.forEach.call(sections, function (s) {
      sectionObserver.observe(s);
    });
  }
})();
