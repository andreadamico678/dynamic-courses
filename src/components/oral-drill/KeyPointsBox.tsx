import React from 'react';
import MathText from '../MathText';

interface KeyPointsBoxProps {
  keyPoints: string[];
  chapterLink?: string;
  chapterLabel?: string;
}

export default function KeyPointsBox({
  keyPoints,
  chapterLink,
  chapterLabel,
}: KeyPointsBoxProps) {
  return (
    <div className="dc-oral-compare-col">
      <ul className="dc-oral-keypoints">
        {keyPoints.map((kp, idx) => (
          <li key={idx}>
            <MathText text={kp} rich />
          </li>
        ))}
      </ul>
      {chapterLink && chapterLabel && (
        <div className="dc-oral-chapter-inline">
          <a href={chapterLink}>{chapterLabel} ↗</a>
        </div>
      )}
    </div>
  );
}
