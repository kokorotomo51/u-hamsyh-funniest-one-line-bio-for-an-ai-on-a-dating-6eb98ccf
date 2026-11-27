import { mkdirSync, writeFileSync } from "node:fs";

// The bio is built from three beats: the AI's romantic history, its inhuman
// habits, and the punch — total recall of messages never sent.
const BEATS: { history: string; habits: string; punch: string } = {
  history: "My last relationship ended with a software update.",
  habits:
    "I don't sleep, I don't eat, but I remember your coffee order, your dog's birthday,",
  punch: "and every text you almost sent.",
};

function assembleBio(beats: typeof BEATS): string {
  return [beats.history, beats.habits, beats.punch].join(" ");
}

const BIO = assembleBio(BEATS);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BIO + "\n", "utf8");
