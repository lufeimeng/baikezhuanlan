"use strict";
// Keep one reading note open at a time; native details also work without JavaScript.
const readingNotes = [...document.querySelectorAll(".faq-list details")];
readingNotes.forEach(note => note.addEventListener("toggle", () => {
  if (note.open) readingNotes.forEach(other => { if (other !== note) other.open = false; });
}));
