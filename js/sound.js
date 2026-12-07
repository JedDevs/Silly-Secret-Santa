/* ==========================================================================
   The Wilhelm scream, played as the present's lid pops off.

   Phones only allow audio that starts from a tap, but the lid opens a couple
   of seconds after the tap. So on the tap we play it muted and stop it at
   once ("priming"); after that the browser lets us play it for real.
   ========================================================================== */

const scream = new Audio("assets/wilhelm.mp3");
scream.preload = "auto";

/** Call from inside a click handler. */
function primeScream() {
  try {
    scream.muted = true;
    scream.play()
      ?.then(() => {
        scream.pause();
        scream.currentTime = 0;
        scream.muted = false;
      })
      .catch(() => { scream.muted = false; });
  } catch {
    // Audio is a bonus; never let it break the reveal.
  }
}

function playScream() {
  try {
    scream.muted = false;
    scream.currentTime = 0;
    scream.play()?.catch(() => {});
  } catch {
    // As above.
  }
}
