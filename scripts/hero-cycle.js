/* One 36-second day in the homepage banner. The site theme stays independent. */
(function () {
  const cycle = 36;
  const halfDay = cycle / 2;
  const skyTracks = new WeakMap();
  let stridePaths;
  let elapsed;
  let userPaused = false;

  // Sample the two traced paths once. SVG interpolates the poses without a JS frame loop.
  function strideFrames(path, right) {
    const hip = right ? 100 : 59;
    const ankleX = right ? 111 : 44;
    const ankleY = right ? 108 : 103;
    const radians = Math.PI / 180;
    // The mark occupies 62% of the 200-unit emblem. Its viewBox is centered at (90, 80).
    const scale = 124 / 114;
    const points = [];
    const commands = path.split(/-?[\d.]+ +-?[\d.]+/g);
    for (const pair of path.matchAll(/(-?[\d.]+) +(-?[\d.]+)/g)) {
      const x = Number(pair[1]);
      const y = Number(pair[2]);
      const t = Math.min(1, Math.max(0, (y - 88) / 34));
      const weight = Math.max(0, (y - 27) / 109);
      points.push({
        x,
        y,
        ankle: t * t * (3 - 2 * t),
        weight,
        bend: 3.8 * Math.sin(Math.min(1, weight) * Math.PI),
      });
    }

    const poses = Array.from({ length: 24 }, (_, i) => {
      const phase = (2 * Math.PI * i) / 24;
      const swing = Math.sin(phase);
      const lift = Math.max(0, right ? -swing : swing) ** 1.65;
      const advance = (1 - Math.cos(phase)) / 2;
      const angle = radians * (right ? 6.5 : -7.4) * advance;
      const roll = radians * ((right ? 17 : -14) * advance + (right ? 4 : 7) * lift);
      const cos = Math.cos(angle),
        sin = Math.sin(angle);
      const footCos = Math.cos(roll),
        footSin = Math.sin(roll);
      const bob = 1.45 * swing * swing - 0.65 * Math.sin(2 * phase);
      let gap = Infinity;
      for (const p of points) {
        const u = p.x - ankleX,
          v = p.y - ankleY;
        const x = p.x - hip + p.ankle * ((footCos - 1) * u - footSin * v);
        const y = p.y - 24 + p.ankle * (footSin * u + (footCos - 1) * v);
        p.px = hip + cos * x - sin * y + 1.15 * swing + lift * p.bend;
        p.py = 24 + sin * x + cos * y - bob;
        if (p.y > 100) {
          // Follow the top quadratic of Brand.heroMark() in mark coordinates.
          const q = 0.5 + ((p.px - 90) * scale) / 196;
          const ground = 80 + (79 - 56 * q + 54 * q * q - 0.6) / scale;
          gap = Math.min(gap, ground - p.py);
        }
      }
      const offset = gap - 10.5 * lift;
      return (
        points
          .map((p, j) => commands[j] + p.px.toFixed(2) + " " + (p.py + p.weight * offset).toFixed(2))
          .join("") + commands.at(-1)
      );
    });
    return [...poses, poses[0]].join(";");
  }

  function addMotion(svg, target, tag, attributes) {
    const motion = document.createElementNS(svg.namespaceURI, tag);
    motion.setAttribute("repeatCount", "indefinite");
    for (const [key, value] of Object.entries(attributes)) motion.setAttribute(key, value);
    target.append(motion);
  }

  function animateMark(svg) {
    const path = svg.querySelector(".emblem-orbit").getAttribute("d");
    // The gap in the dotted orbit moves with the light. Both endpoints are below the horizon.
    svg.querySelectorAll(".orbit-traveller").forEach((node) => {
      node.removeAttribute("transform");
      addMotion(svg, node, "animateMotion", {
        path,
        dur: halfDay + "s",
        calcMode: "linear",
        keyTimes: "0;0.8;1",
        keyPoints: "0;1;1",
      });
    });
    stridePaths ??= window.ELEVEN_BRAND.legs.map((path, i) => strideFrames(path, i === 1));
    svg.querySelectorAll(".ew-leg").forEach((leg, i) => {
      addMotion(svg, leg, "animate", { attributeName: "d", dur: "1.8s", values: stridePaths[i] });
    });
    // Move a narrow band of changing light over both legs so the whole mark never fades to grey.
    svg.querySelector(".emblem-stride").setAttribute("fill", "url(#stride-ink)");
    addMotion(svg, svg.querySelector("#stride-ink"), "animateTransform", {
      attributeName: "gradientTransform",
      type: "translate",
      dur: cycle + "s",
      values: "0 -16;0 -16;0 176;0 176;0 -16;0 -16",
      keyTimes: [0, 15, 16.6, 32.8, 34.4, cycle].map((t) => t / cycle).join(";"),
    });
  }

  function animateSky(banner) {
    const tracks = [];
    function track(node, property, stops) {
      const frames = stops.map(([second, value]) => ({ offset: second / cycle, [property]: value }));
      tracks.push(node.animate(frames, { duration: cycle * 1000, iterations: Infinity }));
    }
    const find = (selector) => banner.querySelector(selector);

    // The upper sky darkens first. Warm light lingers near the horizon and returns there at dawn.
    const palette = [
      [0, "#7ea5b1", "#ffbd8c"],
      [5, "#9bc3ce", "#ffe2bb"],
      [9, "#b6d4d8", "#ffe8bf"],
      [13, "#bb9fa2", "#ffbf88"],
      [14.5, "#958da2", "#f79a68"],
      [16, "#555678", "#966575"],
      [18, "#233456", "#534c74"],
      [25, "#0b1d35", "#325277"],
      [31, "#202d4a", "#51516b"],
      [33, "#4f5170", "#8f5762"],
      [35, "#ada9b7", "#ffb576"],
      [36, "#7ea5b1", "#ffbd8c"],
    ];
    track(
      find(".hero-sky"),
      "backgroundColor",
      palette.map(([t, color]) => [t, color]),
    );
    track(
      find(".sky-horizon"),
      "backgroundColor",
      palette.map(([t, , color]) => [t, color]),
    );
    track(find(".sky-wash"), "backgroundColor", [
      [0, "#fcf6e8"],
      [14, "#fcf6e8"],
      [15.35, "#b4a5a0"],
      [16.25, "#374359"],
      [17.3, "#0c1c32"],
      [31.8, "#0c1c32"],
      [33, "#374359"],
      [34.1, "#b4a5a0"],
      [35, "#fcf6e8"],
      [36, "#fcf6e8"],
    ]);
    track(find(".terrain canvas:nth-child(2)"), "opacity", [
      [0, 0],
      [13, 0],
      [15, 0.32],
      [17.5, 1],
      [31, 1],
      [33, 0.58],
      [35.3, 0],
      [36, 0],
    ]);
    track(find(".clouds"), "opacity", [
      [0, 1],
      [13, 1],
      [18, 0.1],
      [31, 0.1],
      [36, 1],
    ]);
    track(find(".cranes"), "color", [
      [0, "#183e49"],
      [14, "#183e49"],
      [18, "#afc7dd"],
      [32, "#afc7dd"],
      [36, "#183e49"],
    ]);
    track(find(".sky-glow"), "opacity", [
      [0, 0.38],
      [4, 0.06],
      [7.2, 0],
      [10, 0.09],
      [13.4, 0.49],
      [14.5, 0.37],
      [16.5, 0],
      [31.5, 0],
      [33.5, 0.18],
      [35.4, 0.43],
      [36, 0.38],
    ]);
    track(find(".sky-glow"), "transform", [
      [0, "scaleX(-1)"],
      [7.2, "scaleX(-1)"],
      [7.2, "scaleX(1)"],
      [25.2, "scaleX(1)"],
      [25.2, "scaleX(-1)"],
      [36, "scaleX(-1)"],
    ]);
    track(find(".sky-stars"), "opacity", [
      [0, 0],
      [14, 0],
      [16, 0.2],
      [18.5, 0.8],
      [25.2, 1],
      [30, 0.86],
      [33, 0.43],
      [35.4, 0],
      [36, 0],
    ]);
    track(find(".emblem-sun"), "opacity", [
      [0, 1],
      [14.4, 1],
      [15, 0],
      [35.5, 0],
      [36, 1],
    ]);
    track(find(".emblem-moon"), "opacity", [
      [0, 0],
      [18, 0],
      [18.6, 1],
      [31.8, 1],
      [32.4, 0],
      [36, 0],
    ]);

    // Only a small part of a line crosses mid-grey at once. Dawn reverses the order.
    const change = (day, night, dusk, dawn, span) => [
      [0, day],
      [dusk - span, day],
      [dusk + span, night],
      [dawn - span, night],
      [dawn + span, day],
      [36, day],
    ];
    const ink = (node, dusk, dawn, span) => {
      if (CSS.supports("background-clip", "text")) {
        node.classList.add("sky-ink");
        track(node, "backgroundPosition", change("100% 0%", "0% 0%", dusk, dawn, span));
      } else {
        track(node, "color", change("#171918", "#f7f5ee", dusk, dawn, 0.25));
      }
    };
    ink(find(".hero-title"), 15.86, 33.48, 0.68);
    ink(find(".hero-lede"), 15.98, 33.26, 0.48);
    // Let the underlying ink sweep pass through the name at twilight.
    const dayRed = "var(--brand-vermilion-deep)";
    const nightRed = "var(--brand-vermilion-bright)";
    const twilight = CSS.supports("background-clip", "text") ? "transparent" : "inherit";
    track(find(".hero-name"), "color", [
      [0, dayRed],
      [13.5, dayRed],
      [15.5, twilight],
      [16.46, twilight],
      [19, nightRed],
      [31, nightRed],
      [32.78, twilight],
      [33.74, twilight],
      [35.5, dayRed],
      [36, dayRed],
    ]);
    track(find(".ew-mark"), "color", change("#171918", "#f7f5ee", 15.8, 33.6, 0.8));
    track(find(".horizon-arc"), "fill", change("#f44926", "#ff6b4a", 16, 34, 2));
    return tracks;
  }

  function mount(banner, lang, theme, reduced) {
    const releaseRange = window.ELEVEN_ART.mountRange(banner);
    const svg = banner.querySelector(".ew-mark");
    if (!svg.pauseAnimations || !banner.animate) return releaseRange;
    const toggle = banner.querySelector(".stride-toggle");
    const trail = banner.querySelector(".trail");
    const slider = trail.querySelector("input");
    const segment = trail.querySelector(".segment");
    const posters = document.querySelectorAll(".volumes .poster");
    const visiblePosters = new Set(window.IntersectionObserver ? [] : posters);
    const phases =
      lang === "zh"
        ? ["日出", "白昼", "日落", "月升", "星夜", "黎明"]
        : ["Sunrise", "Day", "Sunset", "Moonrise", "Night", "Dawn"];
    const labels =
      lang === "zh"
        ? ["暂停画卷与封面动画", "继续画卷与封面动画"]
        : ["Pause landscape and cover animations", "Resume landscape and cover animations"];
    elapsed ??= theme === "dark" ? 24 : 5;
    svg.pauseAnimations();
    let tracks = skyTracks.get(banner);
    if (!tracks) {
      animateMark(svg);
      tracks = animateSky(banner);
      skyTracks.set(banner, tracks);
    }
    const clock = tracks[0];
    tracks.forEach((animation) => animation.pause());
    let visible = true,
      playing = false,
      dragging = false;
    let timer;
    function readClock() {
      elapsed = (clock.currentTime / 1000) % cycle;
    }
    function display() {
      if (playing) readClock();
      if (!dragging) slider.value = elapsed;
      trail.style.setProperty("--percent", (elapsed / cycle) * 100 + "%");
      const phase = phases[[3, 11, halfDay, 21, 32.4, cycle].findIndex((t) => elapsed < t)];
      if (phase !== segment.textContent) {
        segment.textContent = phase;
        slider.setAttribute("aria-valuetext", phase);
      }
    }
    function seek() {
      tracks.forEach((animation) => {
        animation.currentTime = elapsed * 1000;
      });
      svg.setCurrentTime(elapsed);
      display();
    }
    function sync() {
      const enabled = !document.hidden && !userPaused && !reduced;
      const play = enabled && visible && !dragging;
      banner.classList.toggle("moving", play);
      posters.forEach(poster => poster.classList.toggle("moving", enabled && visiblePosters.has(poster)));
      if (play !== playing) {
        playing = play;
        if (play) {
          tracks.forEach((animation) => animation.play());
          svg.unpauseAnimations();
          timer = setInterval(display, 120);
        } else {
          clearInterval(timer);
          readClock();
          tracks.forEach((animation) => animation.pause());
          svg.pauseAnimations();
          seek();
        }
      }
      toggle.title = labels[userPaused ? 1 : 0];
      toggle.setAttribute("aria-label", toggle.title);
      toggle.classList.toggle("paused", userPaused);
    }
    seek();
    toggle.hidden = reduced;
    toggle.onclick = () => {
      userPaused = !userPaused;
      sync();
    };
    trail.hidden = false;
    slider.onpointerdown = () => {
      dragging = true;
      sync();
    };
    slider.oninput = () => {
      elapsed = slider.valueAsNumber;
      seek();
    };
    slider.onpointerup =
      slider.onpointercancel =
      slider.onlostpointercapture =
      slider.onblur =
        () => {
          dragging = false;
          sync();
        };
    const observer =
      window.IntersectionObserver &&
      new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.target === banner) visible = entry.isIntersecting;
          else if (entry.isIntersecting) visiblePosters.add(entry.target);
          else visiblePosters.delete(entry.target);
        }
        sync();
      });
    observer?.observe(banner);
    posters.forEach(poster => observer?.observe(poster));
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      if (playing) readClock();
      clearInterval(timer);
      observer?.disconnect();
      observer?.takeRecords();
      releaseRange?.();
      document.removeEventListener("visibilitychange", sync);
      banner.classList.remove("moving");
      posters.forEach(poster => poster.classList.remove("moving"));
      svg.pauseAnimations();
      tracks.forEach((animation) => animation.cancel());
    };
  }

  window.ELEVEN_HERO = { mount };
})();
