// Fills the Tote page's question box from the answer bank.
//
// The answers live in _notes/tote-answer-bank.md (not published). Each card there is
//   ### <id>: <question>
//   Asked as: phrasing · phrasing · ...
//   Answer: the answer, word for word, possibly over several lines
//   Link: optional, where to send the visitor
//   Status: optional, for us only (never published)
// scripts/build.mjs calls stampToteFaq() on tote/index.html, which replaces the contents of
// <script type="application/json" id="faq-cards"> with the cards as JSON.

import fs from "node:fs";
import path from "node:path";

// "Link:" text in the answer bank → button label and target on the page.
const LINKS = [
  ["demo", ["Try an example tote", "#top"]],
  ["Pricing", ["See the plans", "#pricing"]],
  ["Give them a reason", ["Discounts", "#disc-h"]],
  ["step 4", ["How Tote works", "#how"]],
  ["What changes", ["What changes with Tote", "#yn-h"]],
  ["Who it's for", ["Who it's for", "#who-h"]],
];

export function readToteFaqCards(root) {
  const text = fs.readFileSync(path.join(root, "_notes/tote-answer-bank.md"), "utf8");
  const cards = [];
  let section = null;
  for (const block of text.split(/\n(?=### |## )/)) {
    if (block.startsWith("## ")) {
      section = block.split("\n")[0].slice(3).trim();
      continue;
    }
    const [head, ...rest] = block.split("\n");
    const m = head.match(/^### ([\w-]+): (.+)$/);
    if (!m) continue;
    const fields = {};
    let key = null;
    for (const line of rest) {
      if (line.trim() === "---") break;
      const f = line.match(/^(Asked as|Answer|Link|Status): ?(.*)$/);
      if (f) {
        key = f[1];
        fields[key] = f[2];
      } else if (key && line.trim()) {
        fields[key] += " " + line.trim();
      }
    }
    const answer = (fields.Answer ?? "").trim();
    if (!answer || answer.includes("NEEDS HOWARD")) continue;
    const card = {
      id: m[1],
      q: m[2].trim(),
      section,
      asked: (fields["Asked as"] ?? "").split("·").map((a) => a.trim()).filter(Boolean),
      a: answer,
    };
    const link = fields.Link ?? "";
    const url = link.match(/https?:\/\/\S+/);
    if (url) card.link = ["Get the Chrome extension", url[0]];
    else {
      const hit = LINKS.find(([needle]) => link.includes(needle));
      if (hit) card.link = hit[1];
    }
    cards.push(card);
  }
  return cards;
}

export function stampToteFaq(html, cards) {
  const json = JSON.stringify(cards, null, 0).replaceAll("</", "<\\/");
  return html.replace(
    /(<script type="application\/json" id="faq-cards">)[\s\S]*?(<\/script>)/,
    (_m, open, close) => `${open}\n${json}\n${close}`,
  );
}
