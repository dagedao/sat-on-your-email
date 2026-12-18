// The cat's out-of-office auto-reply, set up while its human is on vacation.
// Bureaucratic form, feline substance: authority claimed, email sat on,
// urgent matters dispatched off the counter in strict order of importance.
// One line, 158 characters, inside the 200-character gate.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Auto-reply: my human is on vacation, so I am in charge; your email has been sat on, and urgent matters will be knocked off the counter in order of importance.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text);
