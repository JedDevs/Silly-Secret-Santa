/* ==========================================================================
   Decorative effects: fairy lights, snowfall, confetti and the sun.
   ========================================================================== */

const REDUCED_MOTION = matchMedia("(prefers-reduced-motion: reduce)").matches;
const PARTY_COLOURS = ["#e23b4e", "#2f8f5b", "#f6b93b", "#5bb6e8", "#ff8fa3"];

/** Hang bulbs along the garland's curves (the same curves as its path in index.html). */
function hangFairyLights() {
  const curves = [
    [-10, 6, 150, 64, 300, 16],
    [300, 16, 450, 68, 600, 18],
    [600, 18, 750, 68, 900, 16],
    [900, 16, 1050, 64, 1210, 6],
  ];
  const points = [];
  for (const [x0, y0, x1, y1, x2, y2] of curves) {
    for (let t = 0.1; t < 1; t += 0.2) {
      // Point on a quadratic Bézier curve
      const u = 1 - t;
      points.push([
        u * u * x0 + 2 * u * t * x1 + t * t * x2,
        u * u * y0 + 2 * u * t * y1 + t * t * y2,
      ]);
    }
  }
  document.getElementById("lights").innerHTML = points
    .map(([x, y], i) =>
      `<use href="#bulb" fill="${PARTY_COLOURS[i % PARTY_COLOURS.length]}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"/>`)
    .join("");
}

/** Gentle snow. Seeded so it falls the same way on every visit. */
function startSnow(container, count = 46) {
  if (REDUCED_MOTION) return;
  let seed = 7;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;

  for (let i = 0; i < count; i++) {
    const flake = document.createElement("i");
    const size = 4 + random() * 7;
    flake.className = "flake";
    flake.style.cssText = [
      `left:${random() * 100}%`,
      `width:${size}px`,
      `height:${size}px`,
      `opacity:${0.6 + random() * 0.4}`,
      `animation-duration:${8 + random() * 9}s`,
      `animation-delay:${-random() * 17}s`,
      `--dx:${(random() - 0.5) * 80}px`,
    ].join(";");
    container.appendChild(flake);
  }
}

/** A burst of confetti from the top of the screen. */
function confetti(count = 90) {
  if (REDUCED_MOTION) return;
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("i");
    piece.className = "confetti";
    piece.style.cssText = [
      `left:${Math.random() * 100}vw`,
      `background:${PARTY_COLOURS[i % PARTY_COLOURS.length]}`,
      `animation-duration:${2.2 + Math.random() * 2}s`,
      `animation-delay:${Math.random() * 0.4}s`,
      `--dx:${(Math.random() - 0.5) * 200}px`,
      `--r:${Math.random() * 900}deg`,
    ].join(";");
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
  }
}

/** Tapping the sun reveals Nathan (hover does it on desktop). */
function enableSunPeek() {
  const sun = document.getElementById("sun");
  sun.addEventListener("click", () => sun.classList.toggle("peek"));
}
