/* ==========================================================================
   Who's in, who they're buying for, and their personal links.
   Edit this file to change the people, hints or pairings.
   ========================================================================== */

/** Everyone taking part, in the order shown in the dropdown. */
const NAMES = [
  "Amber", "Diego", "Idris", "Imogen", "Isobel", "Jack", "Kat",
  "Leo", "Robin", "Sam", "Tamzin", "Theo", "Will",
];

/** Display names, where they differ from the short name. */
const DISPLAY_NAMES = {
  Sam: "Sam Gibbs",
};

/** Gift hints, shown to whoever is buying for that person. */
const HINTS = {
  Amber: "Amber has just welcomed a new baby, so a little treat or some pampering would be lovely.",
  Will:  "Will loves tattoos, earrings and rings, and drives a BMW.",
  Sam:   "Sam lectures in game development, loves indie games and rings, and has a soft spot for the Teletubbies.",
  Idris: "Idris is a big fan of Renaissance fairs, Merlin and Doctor Who.",
  Diego: "Diego is 27, Italian, loves a good gag gift and is a big horror fan.",
};

/**
 * Giver -> recipient. Stored as reversed base64 JSON so a quick look at the
 * source doesn't spoil anyone's surprise. It is not secure, just polite.
 *
 * To regenerate (macOS/Linux):
 *   echo -n '{"Tamzin":"Isobel",...}' | base64 | rev
 */
const PAIRS = JSON.parse(atob(
  "=0nIzlmcklkI6IybnVWaEJCLi82ZllGRiojIsxWaXJCLi4Wai9mUiojItF2UiwiIyVmYtFkI6ICdhtkIsIibppXbhRlI6Iibld2btlkIsIyblhGViojIvVGTiwiIrNWYKJiOiwWZi92cJJCLiwGbpdlI6IibpJ2bSJCLi0WYTJiOiMXayRWSiwiI0F2SiojIyVmYtFkIsIibld2btlkI6IyblhGViwiIvVGTiojIrNWYKJCLiwWZi92cJJiOi4Wa61WYUJye"
    .split("").reverse().join("")
));

/**
 * Personal links: the page URL plus "#code" skips the name picker and goes
 * straight to that person's reveal, e.g. .../Silly-Secret-Santa/#leo-64bc
 */
const LINKS = {
  "amber-dda0":  "Amber",
  "diego-2779":  "Diego",
  "idris-0ab8":  "Idris",
  "imogen-fcf4": "Imogen",
  "isobel-85a8": "Isobel",
  "jack-eb64":   "Jack",
  "kat-e16a":    "Kat",
  "leo-64bc":    "Leo",
  "robin-cc55":  "Robin",
  "sam-99e5":    "Sam",
  "tamzin-ffa6": "Tamzin",
  "theo-026e":   "Theo",
  "will-dc4f":   "Will",
};

/** The name to show for a person. */
const displayName = name => DISPLAY_NAMES[name] || name;
