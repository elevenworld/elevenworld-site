// Original landscape and print illustrations. Rasterize the detailed relief once.
(function () {
  const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  function rng(n) {
    return () => (n = (n * 16807) % 2147483647) / 2147483647;
  }
  function drawRange(scale, [canvas, dark]) {
    const W = 1200,
      H = 420,
      water = 326;
    canvas.width = Math.round(W * scale);
    canvas.height = Math.round(H * scale);
    const g = canvas.getContext("2d");
    g.scale(scale, scale);
    const rand = rng(210273);
    function line(x, y, u, v, c, w = 1) {
      g.strokeStyle = c;
      g.lineWidth = w;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(u, v);
      g.stroke();
    }
    function shape(points, color) {
      g.beginPath();
      points.forEach((p) => g.lineTo(...p));
      g.closePath();
      g.fillStyle = color;
      g.fill();
    }
    function ridge(nodes, rough) {
      const a = [];
      const fractal = (x, y, u, v, amp) => {
        if (u - x <= 1) {
          a[x] = y;
          a[u] = v;
          return;
        }
        const mid = (x + u) >> 1,
          h = (y + v) * 0.5 + (rand() - 0.5) * amp;
        fractal(x, y, mid, h, 0.58 * amp);
        fractal(mid, h, u, v, 0.58 * amp);
      };
      nodes.slice(1).forEach(([x, y], j) => fractal(...nodes[j], x, y, rough));
      return a;
    }
    function pine(x, y, h, col) {
      const left = (rand() - 0.5) * h * 0.09;
      line(x, y, x + left, y - h, col, Math.max(0.28, h * 0.014));
      const N = Math.floor(6 + h * 0.18);
      for (let i = 0; i < N; i++) {
        let t = (0.9 * i + 0.65) / N,
          top = y - h + h * t * 0.89,
          width = (0.2 + rand() * 0.8) * h * (0.03 + 0.105 * t),
          at = x + left * (1 - t);
        shape(
          [
            [at, top - h * 0.12],
            [at - width, top + width * 0.42],
            [at, top + width * 0.28],
            [at + width * (0.5 + rand() * 0.7), top + width * 0.62],
          ],
          col,
        );
      }
    }
    const peaks = [
      [
        [0, 295],
        [120, 301],
        [436, 314],
        [568, 287],
        [627, 254],
        [662, 260],
        [737, 239],
        [788, 250],
        [849, 239],
        [913, 218],
        [962, 207],
        [1016, 178],
        [1065, 190],
        [1138, 133],
        [1200, 155],
      ],
      [
        [0, 305],
        [105, 332],
        [458, 340],
        [583, 302],
        [682, 279],
        [740, 281],
        [819, 249],
        [908, 242],
        [975, 217],
        [1038, 208],
        [1098, 182],
        [1166, 141],
        [1200, 129],
      ],
      [
        [0, 280],
        [135, 324],
        [345, 348],
        [586, 337],
        [687, 302],
        [770, 295],
        [858, 271],
        [921, 262],
        [1000, 237],
        [1080, 233],
        [1200, 169],
      ],
      [
        [0, 296],
        [80, 311],
        [169, 342],
        [227, 369],
        [625, 370],
        [792, 320],
        [904, 291],
        [983, 284],
        [1086, 254],
        [1119, 221],
        [1200, 201],
      ],
      [
        [0, 319],
        [80, 343],
        [201, 356],
        [292, 371],
        [784, 394],
        [891, 331],
        [976, 314],
        [1041, 299],
        [1135, 268],
        [1200, 252],
      ],
    ];
    const colors = ["#c3c2b7", "#91a5a1", "#658582", "#3d6568", "#184349"];
    for (let k = 0; k < 5; k++) {
      const a = ridge(peaks[k], k < 2 ? 24 : 15),
        base = colors[k],
        grad = g.createLinearGradient(0, 172, 0, 333);
      grad.addColorStop(0, base);
      grad.addColorStop(0.55, base);
      grad.addColorStop(1, ["#efe1c9", "#cfcec0", "#9ab0a7", "#668c8a", "#375967"][k]);
      g.save();
      g.beginPath();
      g.moveTo(0, water);
      for (let x = 0; x <= W; x++) g.lineTo(x, a[x]);
      g.lineTo(W, water);
      g.closePath();
      g.fillStyle = grad;
      g.fill();
      g.clip();
      for (let x = 1; x < W; x++) {
        let d = (a[Math.max(0, x - 6)] - a[x]) / 10;
        let length = Math.max(0, water - a[x]) * (0.08 + 0.92 * rand());
        const shade =
          d < -0.11 ? "rgba(9,46,60," + rand() * 0.13 + ")" : "rgba(255,224,170," + rand() * 0.12 + ")";
        line(x, a[x], x - length * 0.75, a[x] + length, shade, 0.8 + rand() * 2);
        if (k < 2 && d > 0.45) {
          shape(
            [
              [x, a[x]],
              [x + 3, a[x] - 2],
              [x - length * 0.25, a[x] + length * 0.23],
              [x - 8, a[x] + 6],
            ],
            "#fff2d73d",
          );
        }
      }
      g.restore();
      if (k >= 2)
        for (let x = 0; x < W; x += 0.7 + rand() * 2) {
          if (a[Math.round(x)] < water - 1)
            pine(x, a[Math.round(x)] + 2, (1 + rand() ** 2 * 3) * (k - 1) * 1.85, base);
        }
    }
    const stream = g.createLinearGradient(0, water, 0, 422);
    stream.addColorStop(0, "#eadbb8");
    stream.addColorStop(0.5, "#8daaa0");
    stream.addColorStop(1, "#46747d");
    g.fillStyle = stream;
    g.fillRect(0, water, W, H - water);
    for (let j = 1; j < 94; j++) {
      const q = water - j * 0.7 - rand() * 3;
      g.globalAlpha = 0.43 * (1 - j / 113);
      g.drawImage(canvas, 0, q * scale, W * scale, scale * 1.6, (rand() - 0.5) * 10, water + j, W, 1);
    }
    g.globalAlpha = 1;
    for (let i = 0; i < 2600; i++) {
      const y = water + rand() ** 1.2 * 95,
        x = rand() * W,
        l = 1 + rand() ** 4 * 44;
      line(x, y, x + l, y, rand() < 0.55 ? "#fff9e03a" : "#0f506922", rand() * 0.86);
    }
    for (let k = 0; k < 385; k++) {
      const q = rand(),
        x = 820 + (rand() + rand() - 1) * (72 + q * 130),
        y = water + q * 94;
      line(x, y, x + rand() * 27, y, rand() < 0.5 ? "#fff8cd9c" : "#ffc76fa6", rand() * 1.25);
    }
    const front = [
      [
        [0, 297],
        [47, 318],
        [138, 340],
        [288, 350],
        [386, 359],
        [488, 360],
        [634, 400],
        [810, 463],
        [922, 423],
        [1045, 366],
        [1164, 344],
        [1200, 322],
      ],
      [
        [0, 335],
        [143, 363],
        [258, 381],
        [459, 398],
        [550, 430],
        [881, 427],
        [963, 390],
        [1045, 377],
        [1163, 339],
        [1200, 327],
      ],
      [
        [0, 372],
        [125, 406],
        [255, 431],
        [820, 463],
        [950, 412],
        [1072, 397],
        [1154, 364],
        [1200, 350],
      ],
    ];
    front.forEach((pts, k) => {
      const clr = ["#335d61", "#153f48", "#0c2d37"][k],
        a = ridge(pts, 9);
      shape([[0, 434], ...a.map((y, x) => [x, y]), [W, 434]], clr);
      for (let x = 0; x < W; x += 1 + rand() * 3) {
        let y = a[Math.floor(x)];
        if (y > 430) continue;
        let h = Math.max(0.4, (160 - x) * 0.23, (x - 1000) * 0.24);
        pine(x, y + 3, 3 + (rand() ** 1.8 * (h + 5) * (k + 2)) / 3, clr);
      }
      if (k === 0) {
        for (let y = 361; y < 378; y += 1.6)
          line(0, y, 460 - (y - 357) * 3 + rand() * 38, y, "#edc69170", 0.55);
      }
    });
    for (const [x, h] of [
      [30, 66],
      [67, 47],
      [1120, 91],
      [1106, 61],
      [1165, 146],
      [1192, 124],
    ])
      pine(x, 400, h, "#0d2c36");
    const data = g.getImageData(0, 0, canvas.width, canvas.height),
      p = data.data;
    for (let j = 0; j < p.length; j += 4)
      if (p[j + 3]) {
        const grain = (rand() + rand() - 1) * 20;
        p[j] += grain;
        p[j + 1] += grain;
        p[j + 2] += grain;
      }
    g.putImageData(data, 0, 0);
    dark.width = canvas.width;
    dark.height = canvas.height;
    for (let j = 0; j < p.length; j += 4)
      if (p[j + 3]) {
        const q = (p[j] * 0.32 + p[j + 1] * 0.5 + p[j + 2] * 0.18) / 255;
        const glint =
          p[j] > 235 &&
          p[j + 1] > 200 &&
          p[j + 2] > 160 &&
          j / p.length > 0.782 &&
          (j / 4) % canvas.width > canvas.width * 0.56
            ? 60
            : 0;
        p[j] = 5 + q * 46 + glint;
        p[j + 1] = 11 + q * 66 + glint;
        p[j + 2] = 22 + q * 92 + glint;
      }
    dark.getContext("2d").putImageData(data, 0, 0);
  }

  let ranges;
  function mountRange(banner) {
    const terrain = banner.querySelector(".terrain");
    ranges ??= [document.createElement("canvas"), document.createElement("canvas")];
    // Size to the actual painted strip (wider than the phone) and keep the
    // same two animated nodes when rotating to a larger viewport.
    function fit() {
      const density = Math.max(terrain.offsetWidth / 1200, terrain.offsetHeight / 420) * window.devicePixelRatio;
      const scale = window.innerWidth > 768 ? 1.65 : Math.min(1.65, Math.max(1, Math.ceil(density * 4) / 4));
      if (ranges[0].width < 1200 * scale) drawRange(scale, ranges);
    }
    // A restored banner already owns both canvases. ResizeObserver checks
    // whether the viewport grew while away, before the next paint.
    if (terrain.firstElementChild !== ranges[0]) {
      fit();
      terrain.prepend(...ranges);
    } else if (!window.ResizeObserver) {
      fit();
    }
    if (window.ResizeObserver && ranges[0].width < 1980) {
      const observer = new ResizeObserver(fit);
      observer.observe(terrain);
      return () => observer.disconnect();
    }
  }

  function panorama() {
    const r = rng(8001);
    const clouds = times(
      41,
      () =>
        `<ellipse cx="${230 + 1000 * r()}" cy="${20 + 245 * r()}" rx="${5 + 94 * r()}" ry="${0.3 + 2 * r() ** 2}" fill="#fffaf0" opacity="${0.08 + 0.23 * r()}"/>`,
    );
    const flight = times(
      7,
      (
        i,
      ) => `<g transform="translate(${582 + i * 19} ${120 - 31 * Math.sin(i * 0.52) - i * 3}) scale(${0.48 + 0.4 * r()}) rotate(${r() * 27 - 17})">
    <path class="wings" style="animation-delay:-${i * 0.73}s" d="M-8 -4Q-1 -4 0 0Q2 -4 9 -5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></g>`,
    );
    const water = times(
      5,
      (j) =>
        `<g class="sparkles" style="animation-delay:-${j * 1.1}s">${times(32, () => {
          const q = r(),
            x = 795 + (r() + r() - 1) * (124 + q * 42);
          return `<path d="M${x} ${328 + q * 79}h${r() * 20 + 3}" stroke-width="${0.4 + r()}" opacity="${0.3 + r() * 0.68}"/>`;
        })}</g>`,
    );
    return `<svg class="atmosphere" aria-hidden="true" viewBox="0 0 1200 420" preserveAspectRatio="none">
    <g class="sky-stars"><g class="twinkle">
      <image href="/assets/brand/stars.svg" width="720" height="320"/>
      <image href="/assets/brand/stars.svg" x="720" width="720" height="320"/>
    </g></g>
    <g class="clouds">${clouds}</g><g class="cranes" opacity=".72">${flight}</g>
    </svg>
    <div class="terrain" aria-hidden="true">
      <svg viewBox="0 0 1200 420" preserveAspectRatio="none">
        <g stroke="#ffefb5">${water}</g>
        <g transform="translate(721 358)">
          <g class="sail">
            <g class="hull">
              <path d="M0 -3V-31" stroke="#233539"/>
              <path d="M-1 -29L-14 -4L-1 -6Z" fill="#db3c1b"/>
              <path d="M2 -22L10 -6H2Z" fill="#ffefc1"/>
              <path d="M-17 -3H14L9 0H-11Z" fill="#232f31"/>
            </g>
            <path class="reflection" d="M-15 2h29M-9 4H6M-11 7H1M-6 10H0M-9 14H2M-4 18H1" stroke="#cf462d" opacity=".6"/>
          </g>
        </g>
      </svg>
    </div>`;
  }

  function wireframe() {
    const project = (u, w) => {
      let x = 490 + u * 6.3 + w * 2.2,
        y =
          216 +
          w * 2.8 -
          100 * Math.exp(-((u - 68) ** 2 / 540 + (w - 1) ** 2 / 100)) -
          60 * Math.exp(-((u - 25) ** 2 / 340 + (w - 8) ** 2 / 150));
      return x.toFixed(1) + "," + y.toFixed(1);
    };
    return `<svg aria-hidden="true" class="wire" viewBox="0 0 1000 300" preserveAspectRatio="xMaxYMid slice"><g stroke="#93ead0" stroke-width=".7" fill="none" opacity=".55">${times(31, (i) => `<polyline points="${times(90, (j) => project(j, i) + " ")}"/>`)}${times(65, (j) => `<polyline points="${times(30, (i) => project(j * 1.4, i) + " ")}"/>`)}</g>
   <path fill="none" stroke="#a4ddff" opacity=".7" stroke-width="1.2" d="M18 26h13m-6.5-6.5v13M968 26h13m-6.5-6.5v13M18 256h13m-6.5-6.5v13M968 256h13m-6.5-6.5v13"/></svg>`;
  }
  function etching(i) {
    const r = rng(4315 + i);
    let paths = "";
    const mountains = (layer, h, col) => {
      const samples = times(
        302,
        (n) =>
          `${n},${(h + Math.sin(n * 0.025 + layer * 0.86) * 10 + Math.sin(n * 0.056 - layer) * 4 + Math.sin(n * 0.12 + 0.6 * layer) * 2 + r() * 2).toFixed(2)} `,
      );
      return `<polygon class="ridges" style="animation-delay:-${layer * 1.2}s" points="-2,191 ${samples} 303,191" fill="${col}"/>`;
    };
    if (i === 0) {
      paths = `<rect width="300" height="180" fill="#f2b382"/><circle class="edition-sun" cx="192" cy="77" r="52" fill="#f13c17"/><circle class="edition-sun" cx="192" cy="77" r="80" fill="none" stroke="#fff1c6" opacity=".9" stroke-width=".6" stroke-dasharray="2 3"/>
  ${["#f79563", "#e77c4b", "#b95236", "#853b37", "#512a30", "#231e29"].map((c, k) => mountains(k, 91 + k * 12, c)).join("")}
  ${times(6, (k) => `<path d="M${-12 + k * 9} 180Q${158 + k * 3} ${35 + k * 3} 310 ${42 + k * 7}" fill="none" stroke="#ffecca" stroke-width=".6"/>`)}
  <circle class="signal" cx="127" cy="92" r="3.5" fill="#fff6dc"/>`;
    } else if (i === 1) {
      paths = `<rect width="300" height="180" fill="#152f36"/>
   ${times(52, (k) => {
     const h = k * 3.75,
       y = 75 + 45 * Math.cos(k / 12);
     return `<path class="wave" style="animation-delay:-${k * 0.063}s" d="M-28 ${h}C63 ${h + 66} 90 ${y - 126} 166 ${y} S253 ${h + 48} 336 ${h - 20}" fill="none" stroke="${k === 23 ? "#ffa559" : k < 23 ? "#bde2c9" : "#7abab6"}" stroke-width="${k === 23 ? 2 : 1}"/>`;
   })}
   <circle cx="153" cy="96" r="54" stroke-width=".6" stroke="#f5efbd" fill="none"/><circle class="orbit-bead" cx="206" cy="87" r="4.8" fill="#ff682d"/>`;
    } else {
      paths = `<rect width="300" height="180" fill="#b7cbd1"/>
  <circle class="edition-sun" cx="110" cy="78" r="46" fill="#fff1bd"/><path d="M-5 127l66-35 16 5 82-68 21 1 77 69 56 10v95H-5Z" fill="#718e9f"/>
  ${times(115, (k) => {
    const x = 157 + r() * 19;
    return `<path d="M${x} ${30 + r() * 6}l${(r() - 0.55) * 152} ${50 + r() * 82}" stroke="${r() > 0.5 ? "#36576c" : "#edeee3"}" opacity=".28" stroke-width="${r() * 3.5}"/>`;
  })}
  <g class="mist" fill="#f6f3db" opacity=".46">${times(21, () => `<ellipse cx="${300 * r()}" cy="${82 + 26 * r()}" rx="${6 + 36 * r()}" ry="${0.3 + r() * 1.3}"/>`)}</g>
  ${["#69869a", "#436780", "#143953", "#0f2633"].map((c, k) => mountains(k + 1, 108 + 13 * k, c)).join("")}
  <path d="M182 0l-18 36 10 13-9 18 21 10-8 28 10 8-3 13 17 14-5 40" fill="none" stroke="#fee7a6" stroke-width="2"/>
  <path class="gold-seam" stroke-dasharray="30 230" d="M182 0l-18 36 10 13-9 18 21 10-8 28 10 8-3 13 17 14-5 40" fill="none" stroke="#fee7a6" stroke-width="2"/>
  <g fill="none" stroke="#fff" stroke-width=".8" opacity=".9"><path d="M36 60v-18h18M247 42h18v18M36 120v18h18M247 138h18v-18"/></g>`;
    }
    return `<div class="poster art-${i}"><svg viewBox="0 0 300 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${paths}</svg></div>`;
  }

  window.ELEVEN_ART = { mountRange, panorama, etching, wireframe };
})();
