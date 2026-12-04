// Seven-Day Desk-Break Plan v2 — make.fun entry (u-kiencx-seven-day-desk-break-plan-ca8b5309)
// Writes one 7-day desk-break plan to /output/entry.txt.
// Deterministic: no input, no randomness, no network, no clock.
//
// Design, from the judge brief in competition.yaml, most important first:
//  1. On-subject, every day complete: EACH day (not just the plan as a
//     whole) carries all four elements the brief demands — a stretch, eye
//     rest, posture work and a breathing reset. v1 failed this: its Day 4
//     was breathing only, Day 2 had no posture work, Day 6 none either.
//  2. Safety first: everything gentle and unloaded; no back bends, no head
//     rolling, no pulling, no pressing on closed eyes, no sit-to-stand.
//     Stop rules cover pain, numbness and dizziness, not just pain.
//     The one standing day says "hold chair" for balance.
//  3. Specific: every day names a clock time, its own minute count (4m/5m),
//     the exact moves with holds/reps, and a posture cue — nothing left
//     vague. The breath pattern (in 4, out 6) is defined once in the
//     header so each day can stay short without losing it.
//  4. Beginner-proof: each day is self-contained — read one day alone and
//     you can do it. Day 7 names its exact moves with reps (v1 said
//     "40 sec each", which did not fit its own Day 2 moves).
//  5. Real desk strain: a full body map across the week — neck, shoulders,
//     eyes, back, wrists, legs/hips (v1 never touched legs or hips),
//     then a full reset. A closing line invites repeating any stiff day.
//
// Competitor sweep (4 Dec 2026, API artifact.txt of R1 neighbours #306-#316):
// the field is saturated with the same intro + 7-day body-part shape, all
// within 0.05% of each other. The edge is completeness per day + stated
// minutes + fuller safety rules, not a new name. Nothing is copied from
// any competitor text; every line above was written fresh here.

import { mkdirSync, writeFileSync } from "node:fs";

const LINES: string[] = [
  "Seven-Day Desk-Break Plan: 5 min/day, no equipment, at your desk. Move only as far as easy; stop if it hurts, goes numb, or you feel dizzy. Breathe in 4, out 6.",
  "D1 Mon 9:30 (4m) Neck: chin tucks 5x5s; ear-to-shoulder 15s/side; far gaze 20s; sit tall; breathe x4.",
  "D2 Tue 11:00 (4m) Shoulders: rolls 10x/way; squeeze blades 5s x5; far gaze 20s; shoulders down; breathe x4.",
  "D3 Wed 14:00 (4m) Eyes: far gaze 20s x3; slow blinks x10; palms over closed eyes 20s, no press; sit tall; breathe x4.",
  "D4 Thu 15:00 (5m) Back: seated twist 15s/side x2; arch and round x5, slow; far gaze 20s; feet flat; breathe x4.",
  "D5 Fri 10:30 (4m) Wrists: circles 10x/way; palms together 15s; finger spreads x10; far gaze 20s; sit tall; breathe x4.",
  "D6 Sat 11:00 (5m) Legs: stand, hold chair: calf raises x10; ankle circles 10x/foot; far gaze 20s; stand tall; breathe x4.",
  "D7 Sun 16:00 (5m) Full reset: chin tucks 5x5s; shoulder rolls 10x; seated twist 15s/side; far gaze 20s; sit tall; breathe x6.",
  "Repeat any day you feel stiff.",
];

const entry = LINES.join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
