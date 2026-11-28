import type { NotchEmotionId } from "@/lib/notch-emotions";

interface NotchFaceProps {
  emotion: NotchEmotionId;
  gazeX: number;
  gazeY: number;
  isBlinking: boolean;
}

export function NotchFace({ emotion, gazeX, gazeY, isBlinking }: NotchFaceProps) {
  const gx = gazeX * 3.0;
  const gy = gazeY * 2.1;
  const eyeOffset = `translate(${(gazeX * 1.3).toFixed(2)}, ${(gazeY * 0.9).toFixed(2)})`;
  const pupilOffset = `translate(${gx.toFixed(2)}, ${gy.toFixed(2)})`;
  const ink = "var(--notch-ink)";

  return (
    <svg
      viewBox="0 0 88 38"
      className={emotion === "angry" ? "h-9 w-full select-none animate-notch-angry" : "h-9 w-full select-none"}
      aria-hidden="true"
    >
      {emotion === "calm-round" && (
        <g>
          <g transform={eyeOffset}>
            {isBlinking ? (
              <>
                <line x1="19" y1="18" x2="33" y2="18" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
                <line x1="55" y1="18" x2="69" y2="18" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx="26" cy="18" r="6.8" fill={ink} />
                <circle cx="62" cy="18" r="6.8" fill={ink} />
                <g transform={pupilOffset}>
                  <circle cx="26" cy="18" r="3.3" fill="var(--notch)" />
                  <circle cx="27.2" cy="16.8" r="1.05" fill={ink} />
                  <circle cx="62" cy="18" r="3.3" fill="var(--notch)" />
                  <circle cx="63.2" cy="16.8" r="1.05" fill={ink} />
                </g>
              </>
            )}
          </g>
          <path d="M 38.5 22.5 Q 41.2 26 44 22.5 Q 46.8 26 49.5 22.5" fill="none" stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {emotion === "calm-sleek" && (
        <g>
          <g transform={pupilOffset}>
            <rect x="19" y="16.2" width="14" height={isBlinking ? 1.6 : 3.6} rx="1.8" fill={ink} />
            <rect x="55" y="16.2" width="14" height={isBlinking ? 1.6 : 3.6} rx="1.8" fill={ink} />
          </g>
          <path d="M 39 22.5 Q 41.5 25.5 44 22.5 Q 46.5 25.5 49 22.5" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {emotion === "whistle" && (
        <g>
          <g transform={eyeOffset}>
            <path d="M 19 14.5 Q 26 10.5 33 14.5" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 55 14.5 Q 62 10.5 69 14.5" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
            <circle cx={26 + gx * 0.45} cy={19.5 + gy * 0.35} r="2.1" fill={ink} />
            <circle cx={62 + gx * 0.45} cy={19.5 + gy * 0.35} r="2.1" fill={ink} />
          </g>
          <path d="M 41.5 18.5 C 46.5 18.5 46.5 22 42.5 22.2 C 47 22.6 47 26.2 41.5 26.2" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <circle cx="52" cy="19" r="1.3" fill="var(--aura-whistle)" className="animate-notch-float" />
        </g>
      )}

      {emotion === "crying" && (
        <g>
          <line x1="18.5" y1="13" x2="33.5" y2="13" stroke={ink} strokeWidth="2.3" strokeLinecap="round" />
          <line x1="23.5" y1="13" x2="23.5" y2="23" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <line x1="28.5" y1="13" x2="28.5" y2="23" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <line x1="54.5" y1="13" x2="69.5" y2="13" stroke={ink} strokeWidth="2.3" strokeLinecap="round" />
          <line x1="59.5" y1="13" x2="59.5" y2="23" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <line x1="64.5" y1="13" x2="64.5" y2="23" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="23.5" cy="23.5" rx="1.4" ry="2.2" fill={ink} className="animate-notch-tear" />
          <ellipse cx="28.5" cy="23.5" rx="1.3" ry="2" fill={ink} className="animate-notch-tear-delayed" />
          <ellipse cx="59.5" cy="23.5" rx="1.3" ry="2" fill={ink} className="animate-notch-tear-delayed" />
          <ellipse cx="64.5" cy="23.5" rx="1.4" ry="2.2" fill={ink} className="animate-notch-tear" />
          <ellipse cx="44" cy="22.5" rx="3" ry="3.6" fill="none" stroke={ink} strokeWidth="1.9" />
        </g>
      )}

      {emotion === "angry" && (
        <g>
          <path d="M 20 12.5 L 32 18 L 20 23.5" fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 68 12.5 L 56 18 L 68 23.5" fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 38.5 25 L 44 20.5 L 49.5 25" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <g className="animate-notch-vein" stroke={ink} strokeWidth="1.5" fill="none" strokeLinecap="round">
            <path d="M 74 7 Q 77 9.5 74 12" />
            <path d="M 82 7 Q 79 9.5 82 12" />
            <path d="M 75.5 5.5 Q 78 8.5 80.5 5.5" />
            <path d="M 75.5 13.5 Q 78 10.5 80.5 13.5" />
          </g>
        </g>
      )}

      {emotion === "blep" && (
        <g>
          <path d="M 19 20.5 Q 26 11.5 33 20.5" fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 55 20.5 Q 62 11.5 69 20.5" fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 38.5 20.5 Q 44 23 49.5 20.5" fill="none" stroke={ink} strokeWidth="1.9" strokeLinecap="round" />
          <g className="animate-notch-blep">
            <path d="M 40.6 21.6 L 40.6 26.8 A 3.4 3.4 0 0 0 47.4 26.8 L 47.4 21.6 Z" fill="var(--aura-blep)" stroke={ink} strokeWidth="1.1" />
            <line x1="44" y1="22.2" x2="44" y2="26.8" stroke="var(--notch)" strokeWidth="0.95" strokeLinecap="round" />
          </g>
        </g>
      )}

      {emotion === "dizzy" && (
        <g>
          <g className="animate-notch-spiral">
            <path
              d="M 26 18 m 0 0 a 1.2 1.2 0 1 1 1.6 1 a 2.8 2.8 0 1 1 -3.8 -1.9 a 4.5 4.5 0 1 1 6.1 2.6 a 6.1 6.1 0 1 1 -7.8 -3"
              fill="none"
              stroke={ink}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
          <g className="animate-notch-spiral-reverse">
            <path
              d="M 62 18 m 0 0 a 1.2 1.2 0 1 1 1.6 1 a 2.8 2.8 0 1 1 -3.8 -1.9 a 4.5 4.5 0 1 1 6.1 2.6 a 6.1 6.1 0 1 1 -7.8 -3"
              fill="none"
              stroke={ink}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
          <path d="M 38.5 22.5 Q 41.2 26 44 22.5 Q 46.8 26 49.5 22.5" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {emotion === "blank" && (
        <g>
          <g transform={pupilOffset}>
            <circle cx="26" cy="18" r="3.1" fill={ink} />
            <circle cx="62" cy="18" r="3.1" fill={ink} />
          </g>
          <line x1="38" y1="22.5" x2="50" y2="22.5" stroke={ink} strokeWidth="2.1" strokeLinecap="round" />
        </g>
      )}

      {emotion === "crown" && (
        <g>
          <g transform={pupilOffset}>
            <circle cx="26" cy="20" r="3.6" fill={ink} />
            <circle cx="24.8" cy="18.6" r="1.1" fill="var(--notch)" />
            <circle cx="62" cy="20" r="3.6" fill={ink} />
            <circle cx="60.8" cy="18.6" r="1.1" fill="var(--notch)" />
          </g>
          <g className="animate-notch-float">
            <path
              d="M 35.5 15 L 37.5 8.5 L 41.2 12 L 44 7 L 46.8 12 L 50.5 8.5 L 52.5 15 Z"
              fill="var(--aura-crown)"
              stroke={ink}
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <line x1="35.5" y1="17" x2="52.5" y2="17" stroke="var(--aura-crown)" strokeWidth="1.6" strokeLinecap="round" />
          </g>
          <path d="M 39.5 24.5 Q 41.8 27 44 24.5 Q 46.2 27 48.5 24.5" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}

      {emotion === "hearts" && (
        <g>
          <g transform={eyeOffset}>
            <path
              d="M 26 24.5 C 18.8 19.6 18 13.4 22.4 13 C 24.4 12.8 25.5 14.2 26 15.6 C 26.5 14.2 27.6 12.8 29.6 13 C 34 13.4 33.2 19.6 26 24.5 Z"
              fill="none"
              stroke={ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M 62 24.5 C 54.8 19.6 54 13.4 58.4 13 C 60.4 12.8 61.5 14.2 62 15.6 C 62.5 14.2 63.6 12.8 65.6 13 C 70 13.4 69.2 19.6 62 24.5 Z"
              fill="none"
              stroke={ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>
          <path d="M 38.5 22.5 Q 41.2 25.8 44 22.5 Q 46.8 25.8 49.5 22.5" fill="none" stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {emotion === "sleepy" && (
        <g>
          {[13, 17.5, 22].map((y) => (
            <g key={y}>
              <line x1="19" y1={y} x2="33" y2={y} stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
              <line x1="55" y1={y} x2="69" y2={y} stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
            </g>
          ))}
          <path d="M 39 22.5 Q 41.5 25 44 22.5 Q 46.5 25 49 22.5" fill="none" stroke={ink} strokeWidth="1.7" strokeLinecap="round" />
          <text x="75" y="13" fill={ink} fontSize="7" fontFamily="var(--font-mono)" className="animate-notch-float">
            z
          </text>
        </g>
      )}

      {emotion === "shock" && (
        <g>
          <g transform={eyeOffset}>
            <circle cx="26" cy="18" r="7.1" fill="none" stroke={ink} strokeWidth="2.1" />
            <circle cx={26 + gx * 0.55} cy={18 + gy * 0.55} r="2" fill={ink} />
            <circle cx="62" cy="18" r="7.1" fill="none" stroke={ink} strokeWidth="2.1" />
            <circle cx={62 + gx * 0.55} cy={18 + gy * 0.55} r="2" fill={ink} />
          </g>
          <path d="M 40.5 25 L 44 19 L 47.5 25 Z" fill="none" stroke={ink} strokeWidth="1.9" strokeLinejoin="round" />
          <line x1="10" y1="12" x2="14" y2="15" stroke="var(--aura-shock)" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="78" y1="12" x2="74" y2="15" stroke="var(--aura-shock)" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}