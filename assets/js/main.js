/* LinuxTech · 全站交互脚本 */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isEn = (document.documentElement.lang || "zh").toLowerCase().indexOf("en") === 0;

  /* ---------- 工具 ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* ---------- 顶部导航 ---------- */
  function initHeader() {
    var header = $("#siteHeader");
    if (!header) return;

    function onScroll() {
      header.classList.toggle("scrolled", window.scrollY > 10);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var toggle = $("#navToggle");
    var nav = $("#siteNav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = document.body.classList.toggle("nav-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      $all("a", nav).forEach(function (a) {
        a.addEventListener("click", function () {
          document.body.classList.remove("nav-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
      document.addEventListener("click", function (e) {
        if (!document.body.classList.contains("nav-open")) return;
        if (header.contains(e.target)) return;
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    }
  }

  /* ---------- 滚动出现动画 ---------- */
  function initReveal() {
    var items = $all(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window) || reducedMotion) {
      items.forEach(function (el) { el.classList.add("visible"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 数字滚动 ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count") || "0");
    var suffix = el.getAttribute("data-suffix") || "";
    var prefix = el.getAttribute("data-prefix") || "";
    var decimals = (el.getAttribute("data-count") || "").indexOf(".") >= 0 ? 1 : 0;
    var dur = 1400;
    var start = null;

    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = target * eased;
      el.textContent = prefix + val.toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function initCounters() {
    var nums = $all("[data-count]");
    if (!nums.length) return;

    if (!("IntersectionObserver" in window) || reducedMotion) {
      nums.forEach(function (el) {
        el.textContent = (el.getAttribute("data-prefix") || "") + el.getAttribute("data-count") + (el.getAttribute("data-suffix") || "");
      });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    nums.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 薪资条 ---------- */
  function initBars() {
    var bars = $all(".salary-row .bar i");
    if (!bars.length) return;

    function fill(el) {
      el.style.width = (el.getAttribute("data-width") || "0") + "%";
    }

    if (!("IntersectionObserver" in window) || reducedMotion) {
      bars.forEach(fill);
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          fill(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    bars.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 首屏节点网络背景 ---------- */
  function initCanvas() {
    var canvas = $("#heroCanvas");
    if (!canvas || reducedMotion) return;

    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, nodes = [], running = true, raf = 0;

    function resize() {
      var rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
    }

    function buildNodes() {
      var count = Math.max(24, Math.min(64, Math.round((W * H) / 22000)));
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.6 + 0.8
        });
      }
    }

    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);

      var linkDist = Math.min(150, Math.max(90, W / 9));

      for (var i = 0; i < nodes.length; i++) {
        var a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < -10) a.x = W + 10;
        if (a.x > W + 10) a.x = -10;
        if (a.y < -10) a.y = H + 10;
        if (a.y > H + 10) a.y = -10;

        for (var j = i + 1; j < nodes.length; j++) {
          var b = nodes[j];
          var dx = a.x - b.x, dy = a.y - b.y;
          var d = Math.sqrt(dx * dx + dy * dy);
          if (d < linkDist) {
            ctx.strokeStyle = "rgba(37, 99, 235, " + (0.16 * (1 - d / linkDist)).toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = "rgba(16, 185, 129, 0.7)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    draw();

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        draw();
      }
    });
  }

  /* ---------- 首屏终端打字 ---------- */
  var TERMINAL_SCRIPT_ZH = [
    { cmd: "whoami" },
    { out: "12 年一线运维团队 · 从 200+ 台服务器到跨国云平台", cls: "t-out" },
    { cmd: "uname -a" },
    { out: "Linux career-platform 6.1.0 #一线实战 x86_64 GNU/Linux", cls: "t-out" },
    { cmd: "kubectl get nodes" },
    { out: "NAME           STATUS   ROLES            AGE   VERSION", cls: "t-out" },
    { out: "master-ha-01   Ready    control-plane    5y    v1.29", cls: "t-hi" },
    { out: "worker-01      Ready    <none>           5y    v1.29", cls: "t-out" },
    { out: "edge-node-01   Ready    edge             2y    v1.29", cls: "t-out" },
    { cmd: "echo '下一步，从你开始'" },
    { out: "下一步，从你开始", cls: "t-ok" }
  ];
  var TERMINAL_SCRIPT_EN = [
    { cmd: "whoami" },
    { out: "Linux ops team · 12 years on the front line", cls: "t-out" },
    { cmd: "uname -a" },
    { out: "Linux career-platform 6.1.0 #hands-on x86_64 GNU/Linux", cls: "t-out" },
    { cmd: "kubectl get nodes" },
    { out: "NAME           STATUS   ROLES            AGE   VERSION", cls: "t-out" },
    { out: "master-ha-01   Ready    control-plane    5y    v1.29", cls: "t-hi" },
    { out: "worker-01      Ready    <none>           5y    v1.29", cls: "t-out" },
    { out: "edge-node-01   Ready    edge             2y    v1.29", cls: "t-out" },
    { cmd: "echo 'Next up: your move'" },
    { out: "Next up: your move", cls: "t-ok" }
  ];
  var TERMINAL_SCRIPT = isEn ? TERMINAL_SCRIPT_EN : TERMINAL_SCRIPT_ZH;

  function initTerminal() {
    var body = $("#terminalBody");
    if (!body) return;

    if (reducedMotion) {
      TERMINAL_SCRIPT.forEach(function (item) {
        var line = document.createElement("div");
        if (item.cmd !== undefined) {
          line.innerHTML = '<span class="t-prompt">ops-team:~$ </span><span class="t-cmd">' + item.cmd + "</span>";
        } else {
          line.className = item.cls;
          line.textContent = item.out;
        }
        body.appendChild(line);
      });
      return;
    }

    var cursor = document.createElement("span");
    cursor.className = "terminal-cursor";

    async function run() {
      body.innerHTML = "";
      for (var i = 0; i < TERMINAL_SCRIPT.length; i++) {
        var item = TERMINAL_SCRIPT[i];
        var line = document.createElement("div");

        if (item.cmd !== undefined) {
          line.innerHTML = '<span class="t-prompt">ops-team:~$ </span><span class="t-cmd"></span>';
          body.appendChild(line);
          var cmdEl = line.querySelector(".t-cmd");
          cmdEl.appendChild(cursor);
          for (var k = 0; k < item.cmd.length; k++) {
            cmdEl.insertBefore(document.createTextNode(item.cmd[k]), cursor);
            await sleep(34 + Math.random() * 36);
          }
          await sleep(220);
        } else {
          line.className = item.cls;
          line.textContent = item.out;
          body.appendChild(line);
          await sleep(110);
        }
      }
      await sleep(4200);
      body.style.transition = "opacity .5s";
      body.style.opacity = "0";
      await sleep(520);
      body.style.opacity = "1";
      await sleep(200);
      run();
    }

    var started = false;
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting && !started) {
          started = true;
          run();
          io.disconnect();
        }
      }, { threshold: 0.2 });
      io.observe(body);
    } else {
      run();
    }
  }

  /* ---------- 复制微信号 + Toast ---------- */
  function showToast(msg) {
    var toast = $("#siteToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "siteToast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toast.classList.remove("show"); }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        resolve();
      } catch (e) {
        reject(e);
      }
      document.body.removeChild(ta);
    });
  }

  function initCopy() {
    $all("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var text = btn.getAttribute("data-copy");
        copyText(text).then(function () {
          showToast(isEn ? "WeChat ID copied — open WeChat to add us" : "微信号已复制，打开微信添加好友吧");
        }).catch(function () {
          showToast((isEn ? "Copy failed, please copy manually: " : "复制失败，请手动复制：") + text);
        });
      });
    });
  }

  /* ---------- 年份 ---------- */
  function initYear() {
    $all(".js-year").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* ---------- 启动 ---------- */
  function boot() {
    initHeader();
    initReveal();
    initCounters();
    initBars();
    initCanvas();
    initTerminal();
    initCopy();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
