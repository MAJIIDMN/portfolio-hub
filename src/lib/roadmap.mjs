// Reads the structured parts of ROADMAP.md (its tables and the weekly rhythm list)
// so the roadmap page stays in step with the Markdown instead of copying it.

/** Split ROADMAP.md into { heading: body } by its "## " headings. */
export function sections(markdown) {
  const out = { _intro: "" };
  let current = "_intro";
  for (const line of markdown.split("\n")) {
    const h = line.match(/^## (.+)$/);
    if (h) {
      current = h[1].trim();
      out[current] = "";
    } else if (!line.startsWith("# ")) {
      out[current] += line + "\n";
    }
  }
  return out;
}

/** Rows of the first Markdown table in a section, as arrays of trimmed cells (header excluded). */
export function tableRows(body = "") {
  const lines = body.split("\n").filter((l) => l.trim().startsWith("|"));
  return lines
    .slice(2) // header + separator
    .map((l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
}

/** First paragraph of a section (non-table, non-list text). */
export function firstParagraph(body = "") {
  return body.split(/\n\s*\n/).map((p) => p.trim()).find((p) => p && !p.startsWith("|") && !p.startsWith("-") && !p.startsWith(">")) ?? "";
}

/** "- **Mon–Thu:** build ..." -> [{ label: "Mon–Thu", text: "build ..." }] */
export function labelledList(body = "") {
  return body
    .split("\n")
    .map((l) => l.match(/^- \*\*(.+?):?\*\*:?\s*(.*)$/))
    .filter(Boolean)
    .map((m) => ({ label: m[1].replace(/:$/, ""), text: m[2] }));
}

/** "Months 2–3" -> [2, 3]; "Month 1" -> [1, 1]; "4" -> [4, 4] */
export function monthRange(label) {
  const nums = (label.match(/\d+/g) ?? []).map(Number);
  return nums.length ? [nums[0], nums[nums.length - 1]] : null;
}

/** @typedef {{ type: "text" | "code" | "strong"; value: string } | { type: "project"; slug: string }} Token */

/**
 * Split inline Markdown into text, code and project tokens. A backticked slug such as
 * `rag/grounded-rag-abstention` or `mcp-server-open-data` becomes a project token.
 * @param {string} text
 * @param {Set<string>} slugs
 * @returns {Token[]}
 */
export function tokens(text, slugs) {
  /** @type {Token[]} */
  const out = [];
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/);
  for (const part of parts) {
    if (!part) continue;
    if (part.startsWith("`")) {
      const value = part.slice(1, -1);
      const slug = value.split("/").pop();
      out.push(slugs.has(slug) ? { type: "project", slug } : { type: "code", value });
    } else if (part.startsWith("**")) {
      out.push({ type: "strong", value: part.slice(2, -2) });
    } else {
      out.push({ type: "text", value: part });
    }
  }
  return out;
}

export function parseRoadmap(markdown, slugList) {
  const slugs = new Set(slugList);
  const s = sections(markdown);
  const key = (prefix) => Object.keys(s).find((k) => k.startsWith(prefix));
  const tok = (t) => tokens(t, slugs);

  const openSource = tableRows(s[key("Open-source track")]).map(([when, action]) => ({ when, range: monthRange(when), action: tok(action) }));
  const months = tableRows(s[key("Month-by-month")]).map(([month, focus, output]) => {
    const n = Number(month);
    return {
      month: n,
      focus: tok(focus),
      output: tok(output),
      projects: tok(focus).filter((t) => t.type === "project").map((t) => t.slug),
      openSource: openSource.find((o) => o.range && o.range[0] === n) ?? null,
    };
  });

  return {
    intro: tok(firstParagraph(s._intro)),
    slots: tableRows(s[key("Core combination")]).map(([slot, primary, alternative]) => ({ slot, primary: tok(primary), alternative: tok(alternative) })),
    tip: tok((s[key("Core combination")] ?? "").match(/^> (.*)$/m)?.[1]?.replace(/^Tip:\s*/, "") ?? ""),
    tracks: Object.keys(s)
      .filter((k) => k.startsWith("Alternative track"))
      .map((k) => ({
        title: k.replace(/^Alternative track:\s*/, ""),
        intro: tok(firstParagraph(s[k])),
        slots: tableRows(s[k]).map(([slot, pick]) => ({ slot, pick: tok(pick) })),
      })),
    openSource,
    months,
    rhythm: labelledList(s[key("Weekly rhythm")]).map((r) => ({ label: r.label, text: tok(r.text) })),
  };
}
