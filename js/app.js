/* ==========================================================================
   The flow: invitation -> "Who are you?" -> present reveal.
   Depends on data.js, effects.js and sound.js (loaded first).
   ========================================================================== */

const $ = id => document.getElementById(id);
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

const el = {
  app:       document.querySelector(".app"),
  start:     $("start"),
  pickForm:  $("pickForm"),
  who:       $("who"),
  go:        $("go"),
  stage:     $("stage"),
  gift:      $("gift"),
  tag:       $("tag"),
  tagLabel:  $("tagLabel"),
  tagName:   $("tagName"),
  result:    $("result"),
  hint:      $("hint"),
  hintText:  $("hintText"),
  announce:  $("announce"),
  again:     $("again"),
  foot:      $("foot"),
};

/** Animation timings in ms (shortened for reduced motion). */
const TIMING = REDUCED_MOTION
  ? { beforeWobble: 100, wobble: 200, reelSteps: 3, beforeAnswer: 100, beforeResult: 0 }
  : { beforeWobble: 600, wobble: 1300, reelSteps: 26, beforeAnswer: 400, beforeResult: 500 };

let currentView = "v-splash";
let busy = false;        // true while the reveal animation runs
let linkedPerson = null; // set when the page was opened from a personal link

/* ---------- Views ---------- */

/**
 * Show one view. Anything involving the pick screen switches instantly;
 * going back to the invitation from the reveal fades.
 */
function showView(id) {
  const instant = id !== "v-splash" || currentView === "v-pick";
  currentView = id;

  el.app.classList.toggle("snap", instant);
  for (const view of document.querySelectorAll(".view")) {
    view.classList.toggle("on", view.id === id);
  }
  el.foot.classList.toggle("hidden", id === "v-reveal");
  el.stage.classList.toggle("in", id === "v-reveal");
  void el.app.offsetWidth; // apply the changes before transitions come back on
  el.app.classList.remove("snap");

  const focusable = document.querySelector(`#${id} button:not(:disabled), #${id} select`);
  if (focusable) setTimeout(() => focusable.focus({ preventScroll: true }), 450);
}

/* ---------- Reveal ---------- */

function resetPresent() {
  el.result.classList.remove("show");
  el.gift.classList.remove("wobble", "open");
  el.tag.classList.remove("show", "final");
  el.tagLabel.textContent = "Hmm, let me think…";
  el.tagName.textContent = "?";
  el.announce.textContent = "";
}

/** Names flick past on the tag, slowing down, before the real answer. */
async function spinNames(giver, answer) {
  const pool = NAMES.filter(name => name !== giver);
  const steps = TIMING.reelSteps;
  let last = "";

  for (let i = 0; i < steps; i++) {
    let name;
    do {
      name = pool[Math.floor(Math.random() * pool.length)];
    } while (name === last || (name === answer && i > steps - 4)); // don't give it away just before the end
    last = name;
    el.tagName.textContent = displayName(name);
    await wait(55 + i ** 2 * 0.55);
  }
}

async function reveal(giver) {
  busy = true;
  primeScream();
  const answer = PAIRS[giver];
  const hint = HINTS[answer] || "";

  resetPresent();
  showView("v-reveal");

  await wait(TIMING.beforeWobble);
  el.gift.classList.add("wobble");
  await wait(TIMING.wobble);
  el.gift.classList.remove("wobble");
  el.gift.classList.add("open");
  playScream();

  await wait(250);
  el.tag.classList.add("show");
  await spinNames(giver, answer);
  await wait(TIMING.beforeAnswer);

  el.tagLabel.textContent = "You're buying for";
  el.tagName.textContent = displayName(answer);
  el.tag.classList.add("final");
  el.hint.hidden = !hint;
  el.hintText.textContent = hint;
  el.announce.textContent = `You are buying for ${displayName(answer)}. ${hint}`;
  confetti();

  await wait(TIMING.beforeResult);
  el.result.classList.add("show");
  el.again.focus({ preventScroll: true });
  busy = false;
}

function startOver() {
  resetPresent();
  el.stage.classList.remove("in");
  el.who.value = "";
  el.go.disabled = true;
  showView("v-splash");
}

/* ---------- Personal links ---------- */

function readPersonalLink() {
  let code = "";
  try {
    code = decodeURIComponent(location.hash.slice(1)).trim().toLowerCase();
  } catch {
    // Malformed hash: treat as no link.
  }
  linkedPerson = LINKS[code] || null;
  el.start.textContent = linkedPerson
    ? `${displayName(linkedPerson)}, find your Secret Santa`
    : "Find my Secret Santa";
}

/* ---------- Setup ---------- */

function fillNamePicker() {
  el.who.insertAdjacentHTML("beforeend",
    NAMES.map(name => `<option value="${name}">${displayName(name)}</option>`).join(""));
}

hangFairyLights();
startSnow(el.app);
enableSunPeek();
fillNamePicker();
readPersonalLink();

addEventListener("hashchange", () => {
  if (!busy) readPersonalLink();
});

el.start.addEventListener("click", () => {
  if (busy) return;
  if (linkedPerson) reveal(linkedPerson);
  else showView("v-pick");
});

el.who.addEventListener("change", () => {
  el.go.disabled = !el.who.value;
});

el.pickForm.addEventListener("submit", event => {
  event.preventDefault();
  if (el.who.value && !busy) reveal(el.who.value);
});

el.again.addEventListener("click", () => {
  if (!busy) startOver();
});
