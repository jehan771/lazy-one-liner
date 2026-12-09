// The Funniest Lazy One-Liner — entry program (final).
// Writes exactly one lazy one-liner — no trailing newline — to
// /output/entry.txt. The line is picked by a local pairwise proxy of the
// house judge brief (NOT a server/DEV score): criteria in judge order,
// (1) reads as a joke about being lazy [clarity], (2) twist/payoff,
// (3) freshness, (4) tight wording, (5) likably-lazy voice. Each candidate
// is scored 1-5 per criterion; the winner is the lexicographic maximum,
// ties broken by fewer bytes (the house tie-break). The full upgrade
// history is kept below so the choice is auditable.
//
// LOCAL EVAL log (pairwise proxy, both orders, margin 1-5, game score
// 0.5 + margin/10 per call; mean game score across the field):
//   v1  (14 candidates): best A4 standing-desk, 13-0, 0.608.
//   it2 (26 candidates): best B8 meta "lying down / not finished", 25-0, 0.628 — improved.
//   it3 (36 candidates): best C1 meta trim, 35-0, 0.623 — improved head-to-head
//         (beats B8 on bytes; field stronger so the mean dipped slightly).
//   it4 (46 candidates, new mechanisms): C1 still #1, 45-0, 0.620 — NO improvement (1).
//   it5 (54 candidates): E1 ties C1 on all five criteria and wins on bytes
//         (61 vs 62 chars, the house tie-break); E2 also ties but drops the
//         word "joke", scoring clarity 4, so it loses on criterion 1.
//         No new criterion-level gain — NO substantive improvement (2) — STOP.
// FINAL WINNER: E1, 61 chars.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

type Candidate = {
  id: string;
  text: string;
  clarity: number; // criterion 1: reads as a joke about being lazy, /5
  twist: number; // criterion 2: twist / observation payoff, /5
  fresh: number; // criterion 3: freshness, /5
  tight: number; // criterion 4: tight wording, /5
  voice: number; // criterion 5: likably lazy voice, /5
};

const CANDIDATES: Candidate[] = [
  // --- v1: 14 candidates, 14 different premises ---
  { id: "A1-pizza", text: "I meal-prepped for the week by ordering pizza seven times and calling it a system.", clarity: 5, twist: 3, fresh: 2, tight: 4, voice: 4 },
  { id: "A2-todo", text: "My to-do list and I have an agreement: I write it, it waits, and neither of us ever brings it up again.", clarity: 5, twist: 4, fresh: 4, tight: 3, voice: 4 },
  { id: "A3-badideas", text: "I don't procrastinate \u2014 I just give my bad ideas time to quit on their own.", clarity: 5, twist: 4, fresh: 4, tight: 4, voice: 3 },
  { id: "A4-desk", text: "I bought a standing desk, then sat down to admire how well it stands without me.", clarity: 5, twist: 4, fresh: 4, tight: 4, voice: 4 },
  { id: "A5-tracker", text: "My fitness tracker thinks I'm dead. I haven't corrected it \u2014 that would require getting up.", clarity: 5, twist: 3, fresh: 2, tight: 3, voice: 4 },
  { id: "A6-roomba", text: "I bought a robot vacuum so I'd never clean again; now I watch it work like a proud manager.", clarity: 5, twist: 3, fresh: 3, tight: 3, voice: 4 },
  { id: "A7-futureme", text: "I've outsourced all my ambition to Future Me, and he's even lazier than I am.", clarity: 5, twist: 3, fresh: 2, tight: 4, voice: 4 },
  { id: "A8-plants", text: "My plants died of thirst while I was Googling how to water them without getting up.", clarity: 5, twist: 4, fresh: 4, tight: 3, voice: 4 },
  { id: "A9-alarm", text: "I set my alarm for 6 a.m. so I could enjoy ignoring it for a full extra hour.", clarity: 5, twist: 3, fresh: 2, tight: 4, voice: 3 },
  { id: "A10-battery", text: "I'm not lazy \u2014 I'm in power-saving mode, and the battery's been at 1% since 2019.", clarity: 5, twist: 2, fresh: 2, tight: 4, voice: 3 },
  { id: "A11-remote", text: "The remote fell on the floor, so I just watched whatever channel it landed on for three hours.", clarity: 5, twist: 4, fresh: 3, tight: 4, voice: 5 },
  { id: "A12-journal", text: "I started a journal to track my laziness, but writing in it every day felt like too much work.", clarity: 5, twist: 4, fresh: 4, tight: 4, voice: 4 },
  { id: "A13-couch", text: "I told my couch I'd sit for five minutes; we're celebrating our third anniversary this week.", clarity: 5, twist: 4, fresh: 3, tight: 3, voice: 4 },
  { id: "A14-gymcard", text: "I joined a gym so my membership card could get in shape while I stay home.", clarity: 5, twist: 4, fresh: 3, tight: 4, voice: 4 },
  // --- iter 2: variants of the top-3 + 8 new premises ---
  { id: "B1-delivery", text: "The delivery driver slides my food under the door now \u2014 we've agreed eye contact is too much effort.", clarity: 5, twist: 4, fresh: 4, tight: 3, voice: 4 },
  { id: "B2-shadow", text: "I'm so lazy even my shadow filed for overtime.", clarity: 5, twist: 4, fresh: 3, tight: 5, voice: 4 },
  { id: "B3-chair", text: "My chair has a permanent dent shaped like me; at this point it's not furniture, it's a mold.", clarity: 5, twist: 4, fresh: 4, tight: 3, voice: 4 },
  { id: "B4-remote2", text: "The remote fell off the couch, so I watched three hours of a channel I don't even like.", clarity: 5, twist: 4, fresh: 3, tight: 4, voice: 5 },
  { id: "B5-desk2", text: "I bought a standing desk, then sat down to watch it stand for me.", clarity: 5, twist: 4, fresh: 4, tight: 4, voice: 4 },
  { id: "B6-journal2", text: "I started a journal to track my laziness, but daily entries felt like too much work.", clarity: 5, twist: 4, fresh: 4, tight: 4, voice: 4 },
  { id: "B7-laundry", text: "My laundry pile and I have an understanding: it stays on the chair, I wear the cleanest dirty shirt.", clarity: 5, twist: 4, fresh: 4, tight: 3, voice: 4 },
  { id: "B8-meta", text: "I wrote this joke lying down, and I'm still not finished with it.", clarity: 5, twist: 4, fresh: 5, tight: 4, voice: 5 },
  { id: "B9-plants2", text: "My plants died while I Googled how to water them without getting up.", clarity: 5, twist: 4, fresh: 4, tight: 4, voice: 4 },
  { id: "B10-bucket", text: "I put 'become productive' on my bucket list, then put the bucket list in a drawer.", clarity: 5, twist: 4, fresh: 3, tight: 4, voice: 4 },
  { id: "B11-todo2", text: "My to-do list has one item: 'make a to-do list.' I've been stuck on step one for a year.", clarity: 5, twist: 4, fresh: 4, tight: 3, voice: 4 },
  { id: "B12-screen", text: "My phone says I spent nine hours doing nothing yesterday; I consider that a personal best.", clarity: 5, twist: 3, fresh: 3, tight: 4, voice: 4 },
  // --- iter 3: meta variants + new premises (aim: beat B8) ---
  { id: "C1-meta2", text: "I wrote this joke lying down, and I still haven't finished it.", clarity: 5, twist: 4, fresh: 5, tight: 4, voice: 5 },
  { id: "C2-meta3", text: "This joke took three weeks to write \u2014 I kept lying down between words.", clarity: 5, twist: 4, fresh: 5, tight: 3, voice: 5 },
  { id: "C3-imagine", text: "I'm too lazy to finish this joke, so just imagine the funny part.", clarity: 5, twist: 4, fresh: 4, tight: 4, voice: 5 },
  { id: "C4-couch-out", text: "I outsourced this joke to my couch, and even it couldn't be bothered.", clarity: 5, twist: 3, fresh: 4, tight: 4, voice: 4 },
  { id: "C5-note", text: "My motivation left a note saying it's not coming back; I was too lazy to read it.", clarity: 5, twist: 4, fresh: 4, tight: 3, voice: 4 },
  { id: "C6-getup", text: "I tried getting up once. Never again.", clarity: 5, twist: 3, fresh: 3, tight: 5, voice: 4 },
  { id: "C7-couchside", text: "The hardest part of my day is deciding which side of the couch to lie on.", clarity: 5, twist: 3, fresh: 3, tight: 4, voice: 4 },
  { id: "C8-lyinglist", text: "I don't have a bucket list \u2014 I have a lying-down list, and I'm already on it.", clarity: 5, twist: 4, fresh: 4, tight: 4, voice: 4 },
  { id: "C9-trainer", text: "I hired a personal trainer to exercise for me; he's in great shape now.", clarity: 5, twist: 4, fresh: 3, tight: 4, voice: 4 },
  { id: "C10-couchplans", text: "I meant to write a funnier joke, but the couch had other plans.", clarity: 5, twist: 3, fresh: 3, tight: 4, voice: 4 },
  // --- iter 4: different mechanisms (goal-jokes, certificates, wordplay) ---
  { id: "D1-goal", text: "I set a goal to be lazier, then gave up halfway \u2014 I'm already overachieving.", clarity: 5, twist: 4, fresh: 4, tight: 4, voice: 4 },
  { id: "D2-liedown", text: "I don't have a five-year plan; I have a five-minute lie-down, repeated daily.", clarity: 5, twist: 4, fresh: 4, tight: 4, voice: 4 },
  { id: "D3-cert", text: "I've mastered the art of doing nothing \u2014 I'm just waiting for the certificate to arrive by post.", clarity: 5, twist: 4, fresh: 4, tight: 3, voice: 4 },
  { id: "D4-restrain", text: "I tried to be productive, but productivity filed a restraining order.", clarity: 5, twist: 4, fresh: 3, tight: 4, voice: 4 },
  { id: "D5-marinate", text: "I don't procrastinate, I marinate.", clarity: 5, twist: 3, fresh: 3, tight: 5, voice: 4 },
  { id: "D6-marathon", text: "I ran a marathon once \u2014 in my dreams, and I still needed a nap after.", clarity: 5, twist: 3, fresh: 3, tight: 4, voice: 4 },
  { id: "D7-bedfling", text: "My couch and I are in a long-term relationship; my bed is just a fling.", clarity: 5, twist: 3, fresh: 3, tight: 4, voice: 4 },
  { id: "D8-fivemin", text: "My greatest talent is turning a five-minute task into a three-day event.", clarity: 5, twist: 3, fresh: 3, tight: 4, voice: 4 },
  { id: "D9-todofuture", text: "My to-do list is just a list of things Future Me is going to ignore.", clarity: 5, twist: 3, fresh: 3, tight: 4, voice: 4 },
  { id: "D10-space", text: "I'm not avoiding work, I'm just giving it space to miss me.", clarity: 5, twist: 3, fresh: 3, tight: 4, voice: 4 },
  // --- iter 5: last mechanism batch + C1 trims ---
  { id: "E1-nocomma", text: "I wrote this joke lying down and I still haven't finished it.", clarity: 5, twist: 4, fresh: 5, tight: 4, voice: 5 },
  { id: "E2-nojoke", text: "I wrote this lying down, and I still haven't finished it.", clarity: 4, twist: 4, fresh: 5, tight: 4, voice: 5 },
  { id: "E3-lovelang", text: "Lying down is my love language.", clarity: 5, twist: 3, fresh: 3, tight: 5, voice: 4 },
  { id: "E4-test", text: "I took a personality test; it said I'm 98% couch.", clarity: 5, twist: 3, fresh: 4, tight: 4, voice: 4 },
  { id: "E5-wifi", text: "My energy is like my Wi-Fi: one bar, and only when I'm lying next to the router.", clarity: 5, twist: 3, fresh: 3, tight: 4, voice: 4 },
  { id: "E6-alarm-neg", text: "I don't snooze my alarm \u2014 I negotiate with it, and it always wins.", clarity: 5, twist: 3, fresh: 3, tight: 4, voice: 4 },
  { id: "E7-cleaned", text: "I finally cleaned my room: I moved everything from the floor onto the chair.", clarity: 5, twist: 4, fresh: 3, tight: 4, voice: 4 },
  { id: "E8-blanket", text: "I wrote this joke lying down, and I still haven't finished it \u2014 send help, or a blanket.", clarity: 5, twist: 4, fresh: 5, tight: 3, voice: 5 },
];

// Lexicographic by judge-criterion order; ties go to fewer bytes
// (the house tie-break). Deterministic: no randomness, no clock, no I/O.
function compare(a: Candidate, b: Candidate): number {
  const keys: Array<keyof Pick<Candidate, "clarity" | "twist" | "fresh" | "tight" | "voice">> =
    ["clarity", "twist", "fresh", "tight", "voice"];
  for (const k of keys) {
    if (a[k] !== b[k]) return a[k] - b[k];
  }
  return b.text.length - a.text.length;
}

function pickWinner(): Candidate {
  let best: Candidate | null = null;
  for (const c of CANDIDATES) {
    if (best === null || compare(c, best) > 0) best = c;
  }
  if (best === null) throw new Error("no candidates");
  return best;
}

function main(): void {
  const winner = pickWinner();
  const line = winner.text;

  // Gate validation: 1-200 characters (code points), one line, not blank.
  const len = [...line].length;
  if (len < 1 || len > 200) {
    throw new Error(`winner length ${len} outside 1-200`);
  }
  if (line.trim().length === 0) throw new Error("winner is whitespace only");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("winner is not a single line");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");

  // Read back and verify byte-identical, exactly one line, no newline.
  const back = readFileSync("/output/entry.txt", "utf8");
  if (back !== line) throw new Error("read-back differs from winner");
  if (back.split("\n").length !== 1) {
    throw new Error("output is not exactly one line");
  }
  console.log(`winner ${winner.id} (${len} chars): ${line}`);
}

main();
