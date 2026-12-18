#!/usr/bin/env python3
"""Export token-clean LLM Markdown, per-Part NotebookLM files, and JSONL chunks from MDX chapters."""

from __future__ import annotations

import json
import pathlib
import re
import shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS_ROOT = ROOT / "src" / "content" / "docs"
OUT_DIR = ROOT / "dist-llm"

INTERACTIVE_COMPONENTS = (
    "BodeExplorer",
    "RouthExplorer",
    "PhaseFlowExplorer",
    "DiodeRectifierExplorer",
    "MosfetExplorer",
    "SingleStageExplorer",
    "CmosVtcExplorer",
    "AmdahlExplorer",
    "PipelineExplorer",
    "CacheAddressExplorer",
    "OralDrillSimulator",
)


def _find_tag_end(text: str, start: int) -> int:
    """Return index right after the closing '>' of a JSX tag, respecting quotes and braces."""
    i = start
    n = len(text)
    brace_depth = 0
    quote: str | None = None
    while i < n:
        ch = text[i]
        if quote is not None:
            if ch == "\\" and i + 1 < n:
                i += 2
                continue
            if ch == quote:
                quote = None
            i += 1
            continue
        if ch in ('"', "'"):
            quote = ch
        elif ch == "{":
            brace_depth += 1
        elif ch == "}":
            brace_depth = max(0, brace_depth - 1)
        elif ch == ">" and brace_depth == 0:
            return i + 1
        i += 1
    return -1


def _parse_jsx_attrs(raw_attrs: str) -> dict[str, str]:
    """Parse JSX attributes into raw string values (quoted strings unescaped; braces unwrapped)."""
    attrs: dict[str, str] = {}
    i = 0
    n = len(raw_attrs)
    while i < n:
        while i < n and raw_attrs[i].isspace():
            i += 1
        if i >= n or raw_attrs[i] == "/":
            break
        # Attribute name
        name_start = i
        while i < n and (raw_attrs[i].isalnum() or raw_attrs[i] in "_:-"):
            i += 1
        name = raw_attrs[name_start:i]
        if not name:
            i += 1
            continue
        while i < n and raw_attrs[i].isspace():
            i += 1
        if i >= n or raw_attrs[i] != "=":
            attrs[name] = "true"
            continue
        i += 1  # skip '='
        while i < n and raw_attrs[i].isspace():
            i += 1
        if i >= n:
            break
        if raw_attrs[i] in ('"', "'"):
            q = raw_attrs[i]
            i += 1
            val_chars: list[str] = []
            while i < n:
                c = raw_attrs[i]
                if c == "\\" and i + 1 < n and raw_attrs[i + 1] in (q, "\\"):
                    val_chars.append(raw_attrs[i + 1])
                    i += 2
                    continue
                if c == q:
                    i += 1
                    break
                val_chars.append(c)
                i += 1
            attrs[name] = "".join(val_chars)
        elif raw_attrs[i] == "{":
            depth = 1
            i += 1
            val_start = i
            q: str | None = None
            while i < n and depth > 0:
                c = raw_attrs[i]
                if q is not None:
                    if c == "\\" and i + 1 < n:
                        i += 2
                        continue
                    if c == q:
                        q = None
                else:
                    if c in ('"', "'"):
                        q = c
                    elif c == "{":
                        depth += 1
                    elif c == "}":
                        depth -= 1
                i += 1
            attrs[name] = raw_attrs[val_start : i - 1].strip()
        else:
            val_start = i
            while i < n and not raw_attrs[i].isspace() and raw_attrs[i] != "/":
                i += 1
            attrs[name] = raw_attrs[val_start:i]
    return attrs


def _parse_js_string_array(raw: str) -> list[str]:
    """Extract string items from a JSX array literal like ['a', 'b'] or [\"a\", \"b\"]."""
    raw = raw.strip()
    if not (raw.startswith("[") and raw.endswith("]")):
        return []
    inner = raw[1:-1]
    items: list[str] = []
    i = 0
    n = len(inner)
    while i < n:
        while i < n and inner[i] in " \t\r\n,":
            i += 1
        if i >= n:
            break
        if inner[i] in ('"', "'"):
            q = inner[i]
            i += 1
            chars: list[str] = []
            while i < n:
                c = inner[i]
                if c == "\\" and i + 1 < n and inner[i + 1] in (q, "\\"):
                    chars.append(inner[i + 1])
                    i += 2
                    continue
                if c == q:
                    i += 1
                    break
                chars.append(c)
                i += 1
            items.append("".join(chars))
        else:
            # Skip unexpected token to next comma
            while i < n and inner[i] != ",":
                i += 1
    return items


def _render_stepcheck(attrs: dict[str, str]) -> str:
    prompt = attrs.get("prompt", "").strip()
    if not prompt:
        return ""
    mode = attrs.get("mode", "").strip()
    unit = attrs.get("unit", "").strip()
    expected = attrs.get("expected", "").strip()
    explanation = attrs.get("explanation", "").strip()
    hint = attrs.get("hint", "").strip()
    options_raw = attrs.get("options", "").strip()
    correct_raw = attrs.get("correctIndex", "").strip()

    lines = [f"- **Check:** {prompt}"]
    if mode == "choice" or options_raw:
        options = _parse_js_string_array(options_raw)
        correct_idx: int | None = None
        if re.fullmatch(r"\d+", correct_raw):
            correct_idx = int(correct_raw)
        for idx, opt in enumerate(options):
            letter = chr(ord("A") + idx) if idx < 26 else str(idx + 1)
            marker = " *(correct)*" if correct_idx is not None and idx == correct_idx else ""
            lines.append(f"  - {letter}) {opt}{marker}")
        if correct_idx is not None and not (0 <= correct_idx < len(options)):
            lines.append(f"  - **Answer index:** {correct_idx}")
    elif expected:
        ans = f"`{expected}` {unit}".strip() if unit else f"`{expected}`"
        lines.append(f"  - **Answer:** {ans}")
    if hint:
        lines.append(f"  - **Hint:** {hint}")
    if explanation:
        lines.append(f"  - **Explanation:** {explanation}")
    return "\n".join(lines)


def _replace_jsx_tag(text: str, tag_name: str, renderer) -> str:
    """Replace all self-closing or opening JSX tags `<tag_name ...>` using quote/brace-aware scanning."""
    needle = f"<{tag_name}"
    out: list[str] = []
    pos = 0
    n = len(text)
    while pos < n:
        idx = text.find(needle, pos)
        if idx == -1:
            out.append(text[pos:])
            break
        after = idx + len(needle)
        if after < n and not (text[after].isspace() or text[after] in "/>"):
            out.append(text[pos:after])
            pos = after
            continue
        end = _find_tag_end(text, after)
        if end == -1:
            out.append(text[pos:after])
            pos = after
            continue
        raw_inside = text[after : end - 1].rstrip()
        if raw_inside.endswith("/"):
            raw_inside = raw_inside[:-1]
        attrs = _parse_jsx_attrs(raw_inside)
        out.append(text[pos:idx])
        out.append(renderer(attrs))
        pos = end
    return "".join(out)


def _protect_code_blocks(txt: str) -> tuple[str, list[str]]:
    """Temporarily replace fenced code blocks so JSX stripping never touches code samples."""
    blocks: list[str] = []

    def _stash(match: re.Match[str]) -> str:
        blocks.append(match.group(0))
        return f"\x00CODEBLOCK_{len(blocks) - 1}\x00"

    protected = re.sub(r"```.*?```", _stash, txt, flags=re.S)
    return protected, blocks


def _restore_code_blocks(txt: str, blocks: list[str]) -> str:
    for idx, block in enumerate(blocks):
        txt = txt.replace(f"\x00CODEBLOCK_{idx}\x00", block)
    return txt


def strip_jsx_for_llm(mdx: str) -> str:
    # Remove frontmatter & imports
    txt = re.sub(r"^---\s*\n.*?\n---\s*\n", "", mdx, count=1, flags=re.S)
    txt = re.sub(r"^import\s+[^\n]+\n", "", txt, flags=re.M)

    txt, code_blocks = _protect_code_blocks(txt)

    # Replace Dividers, interactive explorers, and utility badges
    txt = _replace_jsx_tag(
        txt,
        "Divider",
        lambda a: f"\n---\n### [{a['label']}]\n" if a.get("label") else "\n---\n",
    )
    for comp in INTERACTIVE_COMPONENTS:
        txt = _replace_jsx_tag(txt, comp, lambda _a, name=comp: f"[Interactive Simulator: {name}]")
    txt = _replace_jsx_tag(
        txt,
        "UncertainBadge",
        lambda a: f"> *Note: {a['reason']}*" if a.get("reason") else "",
    )
    txt = _replace_jsx_tag(txt, "HomeHub", lambda _a: "")

    # Unwrap Callout, Exercise, StepCheck, details, ProofModal
    txt = _replace_jsx_tag(
        txt,
        "Callout",
        lambda a: f"> **{a['title']}:**" if a.get("title") else "> **Note:**",
    )
    txt = txt.replace("</Callout>", "")

    def _render_exercise(a: dict[str, str]) -> str:
        title = a.get("title", "Exercise")
        level = a.get("level", "")
        hint = a.get("hint", "").strip()
        heading = f"### {title} ({level})" if level else f"### {title}"
        return f"{heading}\n\n*Hint: {hint}*" if hint else heading

    txt = _replace_jsx_tag(txt, "Exercise", _render_exercise)
    txt = txt.replace("</Exercise>", "")
    txt = _replace_jsx_tag(txt, "StepCheck", _render_stepcheck)
    txt = re.sub(r"<details[^>]*>\s*<summary>[^<]*</summary>", "**Worked Solution:**", txt)
    txt = txt.replace("</details>", "")
    txt = _replace_jsx_tag(
        txt,
        "ProofModal",
        lambda a: f"> **Proof — {a['title']}:**\n" if a.get("title") else "> **Proof:**\n",
    )
    txt = txt.replace("</ProofModal>", "")
    txt = re.sub(
        r"<figure[^>]*>(?:(?!</figure>).)*?<figcaption>(.*?)</figcaption>\s*</figure>",
        r"*Figure: \1*",
        txt,
        flags=re.S,
    )

    txt = _restore_code_blocks(txt, code_blocks)
    return re.sub(r"\n{3,}", "\n\n", txt).strip()


def _extract_title(raw: str, fallback: str) -> str:
    m_title = re.search(r'^title:\s*"([^"]+)"', raw, re.M)
    if m_title:
        return m_title.group(1)
    m_plain = re.search(r"^title:\s*([^\n]+)$", raw, re.M)
    if m_plain:
        return m_plain.group(1).strip().strip("\"'")
    return fallback


def _group_label(part_name: str) -> str:
    m = re.match(r"^(\d+)-(.+)$", part_name)
    if m:
        return f"Part {int(m.group(1))}: {m.group(2).replace('-', ' ').title()}"
    return part_name.replace("-", " ").title()


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    parts_root = OUT_DIR / "parts"
    if parts_root.exists():
        shutil.rmtree(parts_root)
    parts_root.mkdir(parents=True, exist_ok=True)

    for course_dir in sorted(p for p in DOCS_ROOT.iterdir() if p.is_dir()):
        all_mdx = sorted(course_dir.rglob("*.mdx"))
        index_mdx = course_dir / "index.mdx"
        chapters = [
            p for p in all_mdx
            if course_dir.name == "master" or p != index_mdx
        ]

        full_md: list[str] = []
        toc_lines: list[str] = []
        chunks: list[dict] = []
        grouped: dict[str, list[tuple[str, str]]] = {}

        if index_mdx.exists() and course_dir.name != "master":
            raw_idx = index_mdx.read_text(encoding="utf-8")
            idx_title = _extract_title(raw_idx, course_dir.name)
            idx_clean = strip_jsx_for_llm(raw_idx)
            grouped.setdefault("00-overview", []).append((idx_title, idx_clean))
        else:
            idx_title = course_dir.name
            idx_clean = ""

        for ch in chapters:
            raw = ch.read_text(encoding="utf-8")
            title = _extract_title(raw, ch.stem)
            rel = ch.relative_to(course_dir)
            clean = strip_jsx_for_llm(raw)
            section_md = f"# {title}\n\n{clean}"
            full_md.append(section_md)
            toc_lines.append(f"- {title} (`{rel.as_posix()}`)")

            group_key = rel.parts[0] if len(rel.parts) > 1 else "00-overview"
            grouped.setdefault(group_key, []).append((title, clean))

            # Split into section chunks by ## heading
            for sec in re.split(r"(?=^##\s+)", clean, flags=re.M):
                sec = sec.strip()
                if not sec:
                    continue
                sec_title = sec.splitlines()[0].lstrip("# ").strip()
                chunks.append(
                    {
                        "course": course_dir.name,
                        "chapter": rel.as_posix(),
                        "title": title,
                        "section": sec_title,
                        "content": sec,
                    }
                )

        header_parts = [
            f"# {idx_title} — Complete Course Export",
            f"**Chapters included:** {len(chapters)}",
            "## Table of Contents\n\n" + "\n".join(toc_lines),
        ]
        if idx_clean:
            header_parts.append(idx_clean)
        full_output = "\n\n---\n\n".join(header_parts + full_md) + "\n"
        (OUT_DIR / f"{course_dir.name}.llm.md").write_text(full_output, encoding="utf-8")

        with (OUT_DIR / f"{course_dir.name}.chunks.jsonl").open("w", encoding="utf-8") as f:
            for row in chunks:
                f.write(json.dumps(row, ensure_ascii=False) + "\n")

        # Write NotebookLM-friendly per-Part files for multi-chapter courses
        part_count = 0
        if course_dir.name != "master":
            course_parts_dir = parts_root / course_dir.name
            course_parts_dir.mkdir(parents=True, exist_ok=True)
            for group_key, items in sorted(grouped.items()):
                part_title = "Course Overview" if group_key == "00-overview" else _group_label(group_key)
                part_toc = "\n".join(f"- {t}" for t, _ in items)
                part_header = (
                    f"# {idx_title} — {part_title}\n\n"
                    f"**Chapters in this file ({len(items)}):**\n\n{part_toc}"
                )
                part_body = "\n\n---\n\n".join(
                    [part_header] + [f"# {t}\n\n{c}" for t, c in items]
                )
                (course_parts_dir / f"{group_key}.llm.md").write_text(part_body + "\n", encoding="utf-8")
                part_count += 1

        extra = f", {part_count} part files" if part_count else ""
        print(f"Exported {course_dir.name}: {len(chapters)} chapters, {len(chunks)} chunks{extra} -> {OUT_DIR}")


if __name__ == "__main__":
    main()
