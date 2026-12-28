import React from 'react';
import type { OralDiagram } from '../../data/elettronica-oral';
import MathText from '../MathText';

interface KeyPointsBoxProps {
  keyPoints: string[];
  chapterLink?: string;
  chapterLabel?: string;
  diagrams?: OralDiagram[];
}

export default function KeyPointsBox({
  keyPoints,
  chapterLink,
  chapterLabel,
  diagrams,
}: KeyPointsBoxProps) {
  return (
    <div className="dc-oral-compare-col">
      <div className="dc-oral-kw-legend">
        Punti chiave · <mark className="dc-oral-kw">evidenziato</mark> = indispensabile per considerarla superata
      </div>
      <ul className="dc-oral-keypoints">
        {keyPoints.map((kp, idx) => (
          <li key={idx}>
            <MathText text={kp} rich />
          </li>
        ))}
      </ul>
      {diagrams && diagrams.length > 0 && (
        <details className="dc-oral-diagrams">
          <summary>Schemi di riferimento ({diagrams.length})</summary>
          <div className="dc-oral-diagrams-grid">
            {diagrams.map((fig) => (
              <figure key={fig.src} className="dc-svg-wrap dc-oral-diagram-card">
                <a href={fig.src} target="_blank" rel="noreferrer" title="Apri a schermo intero">
                  <img src={fig.src} alt={fig.label} loading="lazy" />
                </a>
                <figcaption>{fig.label}</figcaption>
              </figure>
            ))}
          </div>
        </details>
      )}
      {chapterLink && chapterLabel && (
        <div className="dc-oral-chapter-inline">
          <a href={chapterLink}>{chapterLabel} ↗</a>
        </div>
      )}
    </div>
  );
}
