/* ==========================================================================
   vLLM-Ascend First-Principles Learning Portal · Shared Interactive Engine
   Traditional IIFE (window.VAL) · Zero ES Module · Zero network fetch · 100% file://
   ========================================================================== */
(function (global) {
  "use strict";

  var VAL = global.VAL || {};

  function qs(sel, root) {
    if (!sel) return null;
    if (typeof sel !== "string") return sel;
    return (root || document).querySelector(sel);
  }

  function qsa(sel, root) {
    if (!sel) return [];
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * Highlight active SVG nodes & animate active flow edges, dimming inactive ones.
   */
  function setSvgActive(svgEl, activeIds, edgeIds, options) {
    if (!svgEl) return;
    var opts = options || {};
    var activeSet = {};
    var edgeSet = {};
    var i;

    if (Array.isArray(activeIds)) {
      for (i = 0; i < activeIds.length; i++) activeSet[activeIds[i]] = true;
    }
    if (Array.isArray(edgeIds)) {
      for (i = 0; i < edgeIds.length; i++) edgeSet[edgeIds[i]] = true;
    }

    var hasActive = Object.keys(activeSet).length > 0;
    var hasEdge = Object.keys(edgeSet).length > 0;

    var nodes = qsa(".val-svg-node", svgEl);
    for (i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      var id = n.getAttribute("id") || "";
      n.classList.remove("val-active", "val-dim");
      if (hasActive) {
        if (activeSet[id]) {
          n.classList.add("val-active");
        } else if (opts.dimOthers !== false) {
          n.classList.add("val-dim");
        }
      }
    }

    var edges = qsa(".val-svg-edge", svgEl);
    for (i = 0; i < edges.length; i++) {
      var e = edges[i];
      var eid = e.getAttribute("id") || "";
      e.classList.remove("val-edge-active", "val-dim");
      if (hasEdge) {
        if (edgeSet[eid]) {
          e.classList.add("val-edge-active");
        } else if (opts.dimOthers !== false) {
          e.classList.add("val-dim");
        }
      }
    }

    // Optional group visibility toggles
    if (Array.isArray(opts.hideIds)) {
      for (i = 0; i < opts.hideIds.length; i++) {
        var hEl = svgEl.getElementById ? svgEl.getElementById(opts.hideIds[i]) : qs("#" + opts.hideIds[i], svgEl);
        if (hEl) hEl.style.display = "none";
      }
    }
    if (Array.isArray(opts.showIds)) {
      for (i = 0; i < opts.showIds.length; i++) {
        var sEl = svgEl.getElementById ? svgEl.getElementById(opts.showIds[i]) : qs("#" + opts.showIds[i], svgEl);
        if (sEl) sEl.style.display = "";
      }
    }
  }

  function renderMetricsHtml(metrics) {
    if (!Array.isArray(metrics) || !metrics.length) return "";
    var html = '<div class="val-metrics">';
    for (var i = 0; i < metrics.length; i++) {
      var m = metrics[i] || {};
      var tone = m.tone ? " tone-" + escHtml(m.tone) : "";
      html +=
        '<div class="val-metric' + tone + '">' +
          '<div class="val-metric-val">' + escHtml(m.value) + "</div>" +
          '<div class="val-metric-lbl">' + escHtml(m.label) + "</div>" +
        "</div>";
    }
    html += "</div>";
    return html;
  }

  function renderTensorHtml(tensor, label) {
    if (!tensor) return "";
    var lines = Array.isArray(tensor) ? tensor : [tensor];
    var body = lines.map(escHtml).join("<br/>");
    return (
      '<div class="val-tensor-box">' +
        '<span class="val-tensor-lbl">' + escHtml(label || "Tensor / State Shape") + "</span>" +
        body +
      "</div>"
    );
  }

  /**
   * VAL.createStepper(containerSelector, config)
   * Drives step-by-step animated SVG dataflow with optional multi-scenario tabs,
   * Play/Pause, Prev/Next, Reset, Speed (0.7x/1x/1.5x), Loop toggle, clickable pills.
   */
  function createStepper(containerSelector, config) {
    var root = qs(containerSelector);
    if (!root || !config) return null;

    var scenarios = Array.isArray(config.scenarios) && config.scenarios.length
      ? config.scenarios
      : [{ id: "default", label: config.label || "默认流程", steps: config.steps || [] }];

    var svgEl = qs("svg", root);
    var controlsHost = qs("[data-val-controls]", root);
    var readoutHost = qs("[data-val-readout]", root);
    var scenarioHost = qs("[data-val-scenarios]", root);

    if (!controlsHost) {
      controlsHost = document.createElement("div");
      controlsHost.className = "val-controls";
      root.appendChild(controlsHost);
    }
    if (!readoutHost) {
      readoutHost = document.createElement("div");
      readoutHost.className = "val-readout";
      root.appendChild(readoutHost);
    }

    var state = {
      scenarioIdx: 0,
      stepIdx: 0,
      playing: false,
      loop: config.loop !== false,
      speed: 1,
      baseMs: config.defaultSpeedMs || 1900,
      timer: null
    };

    var speeds = [0.7, 1, 1.5];

    function curScenario() {
      return scenarios[state.scenarioIdx] || scenarios[0];
    }

    function curSteps() {
      var sc = curScenario();
      return (sc && Array.isArray(sc.steps)) ? sc.steps : [];
    }

    function stopTimer() {
      if (state.timer) {
        global.clearInterval(state.timer);
        state.timer = null;
      }
      state.playing = false;
      updatePlayBtn();
    }

    function scheduleTimer() {
      if (state.timer) global.clearInterval(state.timer);
      var interval = Math.max(450, Math.round(state.baseMs / state.speed));
      state.timer = global.setInterval(function () {
        var steps = curSteps();
        if (!steps.length) { stopTimer(); return; }
        if (state.stepIdx + 1 < steps.length) {
          goToStep(state.stepIdx + 1);
        } else if (state.loop) {
          goToStep(0);
        } else {
          stopTimer();
        }
      }, interval);
    }

    function startPlay() {
      var steps = curSteps();
      if (!steps.length) return;
      if (state.stepIdx >= steps.length - 1) {
        goToStep(0);
      }
      state.playing = true;
      updatePlayBtn();
      scheduleTimer();
    }

    function togglePlay() {
      if (state.playing) stopTimer();
      else startPlay();
    }

    function updatePlayBtn() {
      var btn = qs('[data-act="play"]', controlsHost);
      if (btn) {
        btn.textContent = state.playing ? "⏸ 暂停" : "▶ 播放";
      }
    }

    function renderScenarioTabs() {
      if (!scenarioHost) return;
      if (scenarios.length <= 1) {
        scenarioHost.style.display = "none";
        return;
      }
      scenarioHost.style.display = "";
      var html = "";
      for (var i = 0; i < scenarios.length; i++) {
        var sc = scenarios[i];
        var cls = i === state.scenarioIdx ? "val-sc-btn active" : "val-sc-btn";
        html += '<button type="button" class="' + cls + '" data-sc-idx="' + i + '">' + escHtml(sc.label) + "</button>";
      }
      scenarioHost.innerHTML = html;
      var btns = qsa("[data-sc-idx]", scenarioHost);
      for (var j = 0; j < btns.length; j++) {
        btns[j].addEventListener("click", function () {
          var idx = parseInt(this.getAttribute("data-sc-idx"), 10);
          if (!isNaN(idx) && idx !== state.scenarioIdx) {
            stopTimer();
            state.scenarioIdx = idx;
            state.stepIdx = 0;
            renderScenarioTabs();
            renderControls();
            goToStep(0);
          }
        });
      }
    }

    function renderControls() {
      var steps = curSteps();
      var pillsHtml = "";
      for (var i = 0; i < steps.length; i++) {
        pillsHtml +=
          '<button type="button" class="val-step-dot" data-step-idx="' + i + '" title="' +
          escHtml((steps[i] && steps[i].title) || ("Step " + (i + 1))) + '">' +
          (i + 1) + "</button>";
      }

      controlsHost.innerHTML =
        '<div class="val-btn-group">' +
          '<button type="button" class="val-ctrl-btn primary" data-act="play">' + (state.playing ? "⏸ 暂停" : "▶ 播放") + "</button>" +
          '<button type="button" class="val-ctrl-btn" data-act="prev">← 上一步</button>' +
          '<button type="button" class="val-ctrl-btn" data-act="next">下一步 →</button>' +
          '<button type="button" class="val-ctrl-btn" data-act="reset">↺ 重置</button>' +
          '<button type="button" class="val-ctrl-btn" data-act="speed">倍速 ' + state.speed + "x</button>" +
          '<button type="button" class="val-ctrl-btn' + (state.loop ? " active" : "") + '" data-act="loop">🔁 循环</button>' +
        "</div>" +
        '<div class="val-step-pills">' + pillsHtml + "</div>";

      var playBtn = qs('[data-act="play"]', controlsHost);
      var prevBtn = qs('[data-act="prev"]', controlsHost);
      var nextBtn = qs('[data-act="next"]', controlsHost);
      var resetBtn = qs('[data-act="reset"]', controlsHost);
      var speedBtn = qs('[data-act="speed"]', controlsHost);
      var loopBtn = qs('[data-act="loop"]', controlsHost);

      if (playBtn) playBtn.addEventListener("click", togglePlay);
      if (prevBtn) prevBtn.addEventListener("click", function () {
        stopTimer();
        goToStep(Math.max(0, state.stepIdx - 1));
      });
      if (nextBtn) nextBtn.addEventListener("click", function () {
        stopTimer();
        var s = curSteps();
        goToStep(Math.min(s.length - 1, state.stepIdx + 1));
      });
      if (resetBtn) resetBtn.addEventListener("click", function () {
        stopTimer();
        goToStep(0);
      });
      if (speedBtn) speedBtn.addEventListener("click", function () {
        var idx = speeds.indexOf(state.speed);
        state.speed = speeds[(idx + 1) % speeds.length];
        speedBtn.textContent = "倍速 " + state.speed + "x";
        if (state.playing) scheduleTimer();
      });
      if (loopBtn) loopBtn.addEventListener("click", function () {
        state.loop = !state.loop;
        loopBtn.classList.toggle("active", state.loop);
      });

      var dots = qsa("[data-step-idx]", controlsHost);
      for (var k = 0; k < dots.length; k++) {
        dots[k].addEventListener("click", function () {
          stopTimer();
          var target = parseInt(this.getAttribute("data-step-idx"), 10);
          if (!isNaN(target)) goToStep(target);
        });
      }
    }

    function goToStep(idx) {
      var sc = curScenario();
      var steps = curSteps();
      if (!steps.length) return;
      if (idx < 0) idx = 0;
      if (idx >= steps.length) idx = steps.length - 1;
      state.stepIdx = idx;

      var step = steps[idx] || {};

      // Toggle scenario-level SVG groups if configured
      if (svgEl && Array.isArray(config.allScenarioGroups)) {
        for (var g = 0; g < config.allScenarioGroups.length; g++) {
          var gEl = svgEl.getElementById ? svgEl.getElementById(config.allScenarioGroups[g]) : qs("#" + config.allScenarioGroups[g], svgEl);
          if (gEl) gEl.style.display = "none";
        }
      }
      if (svgEl && Array.isArray(sc.showGroups)) {
        for (var s = 0; s < sc.showGroups.length; s++) {
          var sEl = svgEl.getElementById ? svgEl.getElementById(sc.showGroups[s]) : qs("#" + sc.showGroups[s], svgEl);
          if (sEl) sEl.style.display = "";
        }
      }

      setSvgActive(svgEl, step.activeIds, step.edgeIds, {
        dimOthers: step.dimOthers !== false,
        showIds: step.showIds,
        hideIds: step.hideIds
      });

      // Update step pills & prev/next disabled states
      var dots = qsa("[data-step-idx]", controlsHost);
      for (var i = 0; i < dots.length; i++) {
        dots[i].classList.remove("active", "done");
        if (i === idx) dots[i].classList.add("active");
        else if (i < idx) dots[i].classList.add("done");
      }
      var prevBtn = qs('[data-act="prev"]', controlsHost);
      var nextBtn = qs('[data-act="next"]', controlsHost);
      if (prevBtn) prevBtn.disabled = idx === 0;
      if (nextBtn) nextBtn.disabled = idx >= steps.length - 1;

      // Render readout panel
      var toneClass = step.highlightClass ? " " + escHtml(step.highlightClass) : "";
      var badgeText = step.badge || ("Step " + (idx + 1) + " / " + steps.length);
      var captionText = step.caption || step.summary || "";
      var sideHtml = renderTensorHtml(step.tensor, step.tensorLabel || config.tensorLabel) + renderMetricsHtml(step.metrics);

      readoutHost.innerHTML =
        '<div class="val-readout-main">' +
          '<div class="val-readout-head">' +
            '<span class="val-step-badge' + toneClass + '">' + escHtml(badgeText) + "</span>" +
            '<span class="val-step-title">' + escHtml(step.title || "") + "</span>" +
          "</div>" +
          '<p class="val-step-caption">' + escHtml(captionText) + "</p>" +
        "</div>" +
        '<div class="val-readout-side">' + sideHtml + "</div>";

      if (typeof step.onEnter === "function") {
        try { step.onEnter(svgEl, step, idx, sc, root); } catch (e) { /* defensive */ }
      }
      if (typeof config.onRender === "function") {
        try { config.onRender(step, idx, sc, root, svgEl); } catch (e) { /* defensive */ }
      }
    }

    // Keyboard support when stage has focus
    if (!root.hasAttribute("tabindex")) root.setAttribute("tabindex", "0");
    root.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowRight") {
        ev.preventDefault();
        stopTimer();
        goToStep(state.stepIdx + 1);
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        stopTimer();
        goToStep(state.stepIdx - 1);
      } else if (ev.key === " " || ev.key === "Spacebar") {
        ev.preventDefault();
        togglePlay();
      }
    });

    renderScenarioTabs();
    renderControls();
    goToStep(0);

    return {
      goToStep: goToStep,
      play: startPlay,
      pause: stopTimer,
      selectScenario: function (idOrIdx) {
        var targetIdx = typeof idOrIdx === "number" ? idOrIdx : -1;
        if (targetIdx < 0) {
          for (var i = 0; i < scenarios.length; i++) {
            if (scenarios[i].id === idOrIdx) { targetIdx = i; break; }
          }
        }
        if (targetIdx >= 0 && targetIdx < scenarios.length) {
          stopTimer();
          state.scenarioIdx = targetIdx;
          state.stepIdx = 0;
          renderScenarioTabs();
          renderControls();
          goToStep(0);
        }
      }
    };
  }

  /**
   * Blueprint-compatible alias: VAL.createPlayer({ container, ... })
   */
  function createPlayer(config) {
    if (!config || !config.container) return null;
    return createStepper(config.container, config);
  }

  /**
   * VAL.createSwitcher(containerSelector, config)
   * Instant scenario switcher that swaps SVG group visibility, animates flow edges,
   * and updates the bottom insight/tensor/metrics panel.
   */
  function createSwitcher(containerSelector, config) {
    var root = qs(containerSelector);
    if (!root || !config || !Array.isArray(config.scenarios) || !config.scenarios.length) return null;

    var scenarios = config.scenarios;
    var svgEl = qs("svg", root);
    var barHost = qs("[data-val-scenarios]", root);
    var readoutHost = qs("[data-val-readout]", root);

    if (!barHost) {
      barHost = document.createElement("div");
      barHost.className = "val-scenario-bar";
      root.insertBefore(barHost, root.firstChild);
    }
    if (!readoutHost) {
      readoutHost = document.createElement("div");
      readoutHost.className = "val-readout";
      root.appendChild(readoutHost);
    }

    var currentIdx = 0;

    function select(idx) {
      if (idx < 0 || idx >= scenarios.length) return;
      currentIdx = idx;
      var sc = scenarios[idx];

      // Update buttons
      var btns = qsa("[data-sw-idx]", barHost);
      for (var b = 0; b < btns.length; b++) {
        btns[b].classList.toggle("active", b === idx);
      }

      // Hide all managed groups, show active scenario groups
      if (svgEl && Array.isArray(config.allGroups)) {
        for (var g = 0; g < config.allGroups.length; g++) {
          var gEl = svgEl.getElementById ? svgEl.getElementById(config.allGroups[g]) : qs("#" + config.allGroups[g], svgEl);
          if (gEl) gEl.style.display = "none";
        }
      }
      if (svgEl && Array.isArray(sc.showGroups)) {
        for (var s = 0; s < sc.showGroups.length; s++) {
          var sEl = svgEl.getElementById ? svgEl.getElementById(sc.showGroups[s]) : qs("#" + sc.showGroups[s], svgEl);
          if (sEl) sEl.style.display = "";
        }
      }

      setSvgActive(svgEl, sc.activeIds, sc.edgeIds, { dimOthers: sc.dimOthers === true });

      var toneClass = sc.tone ? " tone-" + escHtml(sc.tone) : "";
      var sideHtml = renderTensorHtml(sc.tensor, sc.tensorLabel || config.tensorLabel) + renderMetricsHtml(sc.metrics);
      readoutHost.innerHTML =
        '<div class="val-readout-main">' +
          '<div class="val-readout-head">' +
            '<span class="val-step-badge' + toneClass + '">' + escHtml(sc.badge || sc.label) + "</span>" +
            '<span class="val-step-title">' + escHtml(sc.headline || sc.label) + "</span>" +
          "</div>" +
          '<p class="val-step-caption">' + escHtml(sc.insight || "") + "</p>" +
        "</div>" +
        '<div class="val-readout-side">' + sideHtml + "</div>";

      if (typeof sc.onSelect === "function") {
        try { sc.onSelect(svgEl, root, sc); } catch (e) { /* defensive */ }
      }
    }

    var html = "";
    for (var i = 0; i < scenarios.length; i++) {
      html += '<button type="button" class="val-sc-btn" data-sw-idx="' + i + '">' + escHtml(scenarios[i].label) + "</button>";
    }
    barHost.innerHTML = html;

    var btns = qsa("[data-sw-idx]", barHost);
    for (var j = 0; j < btns.length; j++) {
      btns[j].addEventListener("click", function () {
        var idx = parseInt(this.getAttribute("data-sw-idx"), 10);
        if (!isNaN(idx)) select(idx);
      });
    }

    select(0);

    return { select: select };
  }

  /**
   * VAL.initTabs() - Declarative lightweight tabs ([data-val-tabs])
   */
  function initTabs(rootSelector) {
    var groups = qsa("[data-val-tabs]", rootSelector ? qs(rootSelector) : document);
    for (var i = 0; i < groups.length; i++) {
      (function (group) {
        if (group.getAttribute("data-val-tabs-init") === "1") return;
        group.setAttribute("data-val-tabs-init", "1");
        var btns = qsa("[data-val-tab]", group);
        var panels = qsa("[data-val-panel]", group);
        function activate(key) {
          for (var j = 0; j < btns.length; j++) {
            btns[j].classList.toggle("active", btns[j].getAttribute("data-val-tab") === key);
          }
          for (var k = 0; k < panels.length; k++) {
            panels[k].classList.toggle("active", panels[k].getAttribute("data-val-panel") === key);
          }
        }
        for (var b = 0; b < btns.length; b++) {
          btns[b].addEventListener("click", function () {
            activate(this.getAttribute("data-val-tab"));
          });
        }
        if (btns.length) activate(btns[0].getAttribute("data-val-tab"));
      })(groups[i]);
    }
  }

  /**
   * VAL.initTocHighlight() - Scroll-linked TOC highlight + top reading progress bar
   */
  var tocInitialized = false;
  function initTocHighlight() {
    if (tocInitialized) return;
    tocInitialized = true;

    var progressBar = qs(".val-progress-bar");
    var tocLinks = qsa('.val-toc a[href^="#"]');
    var targets = [];
    for (var i = 0; i < tocLinks.length; i++) {
      var hash = tocLinks[i].getAttribute("href");
      if (hash && hash.length > 1) {
        var el = document.getElementById(hash.slice(1));
        if (el) targets.push({ link: tocLinks[i], el: el });
      }
    }

    function update() {
      if (progressBar) {
        var doc = document.documentElement;
        var maxScroll = Math.max(1, doc.scrollHeight - doc.clientHeight);
        var pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
        progressBar.style.width = pct.toFixed(1) + "%";
      }
      if (!targets.length) return;
      var activeIdx = 0;
      var offset = 120;
      for (var j = 0; j < targets.length; j++) {
        var top = targets[j].el.getBoundingClientRect().top;
        if (top <= offset) activeIdx = j;
      }
      for (var k = 0; k < targets.length; k++) {
        targets[k].link.classList.toggle("active", k === activeIdx);
      }
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  VAL.createStepper = createStepper;
  VAL.createPlayer = createPlayer;
  VAL.createSwitcher = createSwitcher;
  VAL.setSvgActive = setSvgActive;
  VAL.initTabs = initTabs;
  VAL.initTocHighlight = initTocHighlight;
  VAL.initToc = initTocHighlight;

  global.VAL = VAL;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initTabs();
      initTocHighlight();
    });
  } else {
    initTabs();
    initTocHighlight();
  }
})(window);
