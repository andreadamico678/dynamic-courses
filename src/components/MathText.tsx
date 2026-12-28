import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  /** When true, also renders inline **bold** and ==highlight== spans alongside $...$ math */
  rich?: boolean;
}

interface Segment {
  kind: 'text' | 'math';
  value: string;
}

function splitMath(input: string): Segment[] {
  const out: Segment[] = [];
  let i = 0;
  let buf = '';

  while (i < input.length) {
    if (input[i] === '\\' && input[i + 1] === '$') {
      buf += '$';
      i += 2;
      continue;
    }

    if (input[i] === '$') {
      const close = input.indexOf('$', i + 1);
      if (close > i + 1) {
        if (buf) {
          out.push({ kind: 'text', value: buf });
          buf = '';
        }
        out.push({ kind: 'math', value: input.slice(i + 1, close) });
        i = close + 1;
        continue;
      }
    }

    buf += input[i];
    i += 1;
  }

  if (buf) out.push({ kind: 'text', value: buf });
  return out;
}

function renderMathSegments(input: string, keyPrefix = ''): React.ReactNode {
  const segments = splitMath(input);

  return segments.map((seg, idx) => {
    const key = `${keyPrefix}${idx}`;
    if (seg.kind === 'text') {
      return <React.Fragment key={key}>{seg.value}</React.Fragment>;
    }
    try {
      const html = katex.renderToString(seg.value, {
        displayMode: false,
        throwOnError: false,
        strict: false,
      });
      return (
        <span
          key={key}
          className="dc-inline-math"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    } catch {
      return <code key={key}>{seg.value}</code>;
    }
  });
}

export default function MathText({ text, rich = false }: MathTextProps) {
  if (!rich) {
    return <>{renderMathSegments(text)}</>;
  }

  const richParts = text.split(/(==.+?==|\*\*[^*]+\*\*)/g);
  return (
    <>
      {richParts.map((part, idx) => {
        if (part.startsWith('==') && part.endsWith('==') && part.length > 4) {
          return (
            <mark key={idx} className="dc-oral-kw">
              {renderMathSegments(part.slice(2, -2), `h${idx}-`)}
            </mark>
          );
        }
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx}>
              {renderMathSegments(part.slice(2, -2), `b${idx}-`)}
            </strong>
          );
        }
        return (
          <React.Fragment key={idx}>
            {renderMathSegments(part, `t${idx}-`)}
          </React.Fragment>
        );
      })}
    </>
  );
}
