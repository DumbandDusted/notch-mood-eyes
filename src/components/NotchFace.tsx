import type { NotchEmotionId } from "@/lib/notch-emotions";

interface NotchFaceProps {
  emotion: NotchEmotionId;
  gazeX: number;
  gazeY: number;
  isBlinking: boolean;
}

export function NotchFace({ emotion, gazeX, gazeY, isBlinking }: NotchFaceProps) {
  const gx = gazeX * 5.2;
  const gy = gazeY * 3.2;
  const eyeOffset = `translate(${(gazeX * 2.4).toFixed(2)}, ${(gazeY * 1.4).toFixed(2)})`;
  const pupilOffset = `translate(${gx.toFixed(2)}, ${gy.toFixed(2)})`;
  const ink = "var(--notch-ink)";

  return (
    <svg
      viewBox="0 0 220 40"
      className={emotion === "angry" ? "h-10 w-full select-none animate-notch-angry" : "h-10 w-full select-none"}
      aria-hidden="true"
    >
      {emotion !== "crown" && (
        <circle cx="110" cy="10" r="3.2" fill="oklch(0.14 0.01 260)" stroke="oklch(0.22 0.015 260)" strokeWidth="0.8" />
      )}

      {emotion === "calm-round" && (
        <g>
          <g transform={eyeOffset}>
            {isBlinking ? (
              <>
                <line x1="52" y1="21" x2="72" y2="21" stroke={ink} strokeWidth="2.8" strokeLinecap="round" />
                <line x1="148" y1="21" x2="168" y2="21" stroke={ink} strokeWidth="2.8" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx="62" cy="21" r="9.5" fill={ink} />
                <circle cx="158" cy="21" r="9.5" fill={ink} />
                <g transform={pupilOffset}>
                  <circle cx="62" cy="21" r="4.6" fill="var(--notch)" />
                  <circle cx="63.8" cy="19.2" r="1.4" fill={ink} />
                  <circle cx="158" cy="21" r="4.6" fill="var(--notch)" />
                  <circle cx="159.8" cy="19.2" r="1.4" fill={ink} />
                </g>
              </>
            )}
          </g>
          <path d="M 102 24 Q 106 28.5 110 24 Q 114 28.5 118 24" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {emotion === "calm-sleek" && (
        <g>
          <g transform={pupilOffset}>
            <rect x="51" y="18.5" width="22" height={isBlinking ? 2 : 5} rx="2.5" fill={ink} />
            <rect x="147" y="18.5" width="22" height={isBlinking ? 2 : 5} rx="2.5" fill={ink} />
          </g>
          <path d="M 103 24 Q 106.5 28 110 24 Q 113.5 28 117 24" fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {emotion === "whistle" && (
        <g>
          <g transform={eyeOffset}>
            <path d="M 51 16 Q 62 11 73 16" fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round" />
            <path d="M 147 16 Q 158 11 169 16" fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round" />
            <circle cx={62 + gx * 0.45} cy={22 + gy * 0.35} r="2.6" fill={ink} />
            <circle cx={158 + gx * 0.45} cy={22 + gy * 0.35} r="2.6" fill={ink} />
          </g>
          <path d="M 107 19.5 C 113.5 19.5 113.5 23.8 108.5 24 C 114 24.4 114 28.8 107 28.8" fill="none" stroke={ink} strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="122" cy="21" r="1.4" fill="var(--aura-whistle)" className="animate-notch-float" />
        </g>
      )}

      {emotion === "crying" && (
        <g>
          <line x1="51" y1="15" x2="73" y2="15" stroke={ink} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="58" y1="15" x2="58" y2="27" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="66" y1="15" x2="66" y2="27" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="147" y1="15" x2="169" y2="15" stroke={ink} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="154" y1="15" x2="154" y2="27" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="162" y1="15" x2="162" y2="27" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="58" cy="27" rx="1.8" ry="2.8" fill={ink} className="animate-notch-tear" />
          <ellipse cx="66" cy="27" rx="1.6" ry="2.5" fill={ink} className="animate-notch-tear-delayed" />
          <ellipse cx="154" cy="27" rx="1.6" ry="2.5" fill={ink} className="animate-notch-tear-delayed" />
          <ellipse cx="162" cy="27" rx="1.8" ry="2.8" fill={ink} className="animate-notch-tear" />
          <ellipse cx="110" cy="24.5" rx="4.2" ry="5" fill="none" stroke={ink} strokeWidth="2.3" />
        </g>
      )}

      {emotion === "angry" && (
        <g>
          <path d="M 53 14 L 71 21 L 53 28" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 167 14 L 149 21 L 167 28" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 102 27.5 L 110 21.5 L 118 27.5" fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <g className="animate-notch-vein" stroke={ink} strokeWidth="1.9" fill="none" strokeLinecap="round">
            <path d="M 176 9 Q 180 12 176 15" />
            <path d="M 186 9 Q 182 12 186 15" />
            <path d="M 178 7 Q 181 11 184 7" />
            <path d="M 178 17 Q 181 13 184 17" />
          </g>
        </g>
      )}

      {emotion === "blep" && (
        <g>
          <path d="M 52 24 Q 62 12 72 24" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" />
          <path d="M 148 24 Q 158 12 168 24" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" />
          <path d="M 103 22 Q 110 25 117 22" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
          <g className="animate-notch-blep">
            <path d="M 105.5 23.2 L 105.5 29.5 A 4.5 4.5 0 0 0 114.5 29.5 L 114.5 23.2 Z" fill="var(--aura-blep)" stroke={ink} strokeWidth="1.3" />
            <line x1="110" y1="24" x2="110" y2="29.5" stroke="var(--notch)" strokeWidth="1.1" strokeLinecap="round" />
          </g>
        </g>
      )}

      {emotion === "dizzy" && (
        <g>
          <g className="animate-notch-spiral">
            <path
              d="M 62 21 m 0 0 a 1.6 1.6 0 1 1 2.2 1.4 a 3.8 3.8 0 1 1 -5.2 -2.6 a 6.2 6.2 0 1 1 8.4 3.6 a 8.4 8.4 0 1 1 -10.8 -4.2"
              fill="none"
              stroke={ink}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
          <g className="animate-notch-spiral-reverse">
            <path
              d="M 158 21 m 0 0 a 1.6 1.6 0 1 1 2.2 1.4 a 3.8 3.8 0 1 1 -5.2 -2.6 a 6.2 6.2 0 1 1 8.4 3.6 a 8.4 8.4 0 1 1 -10.8 -4.2"
              fill="none"
              stroke={ink}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
          <path d="M 102 24 Q 106 28.5 110 24 Q 114 28.5 118 24" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {emotion === "blank" && (
        <g>
          <g transform={pupilOffset}>
            <circle cx="62" cy="21" r="4.2" fill={ink} />
            <circle cx="158" cy="21" r="4.2" fill={ink} />
          </g>
          <line x1="101" y1="24" x2="119" y2="24" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {emotion === "crown" && (
        <g>
          <g transform={pupilOffset}>
            <circle cx="62" cy="22" r="4.8" fill={ink} />
            <circle cx="60.4" cy="20.2" r="1.4" fill="var(--notch)" />
            <circle cx="158" cy="22" r="4.8" fill={ink} />
            <circle cx="156.4" cy="20.2" r="1.4" fill="var(--notch)" />
          </g>
          <g className="animate-notch-float">
            <path
              d="M 99 18 L 101.5 9.5 L 106.5 14 L 110 7.5 L 113.5 14 L 118.5 9.5 L 121 18 Z"
              fill="var(--aura-crown)"
              stroke={ink}
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <line x1="99" y1="20.5" x2="121" y2="20.5" stroke="var(--aura-crown)" strokeWidth="2" strokeLinecap="round" />
          </g>
          <path d="M 104 27 Q 107 30 110 27 Q 113 30 116 27" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {emotion === "hearts" && (
        <g>
          <g transform={eyeOffset}>
            <path
              d="M 62 29 C 52 22.5 51 14 57 13.5 C 59.8 13.3 61.3 15.2 62 17 C 62.7 15.2 64.2 13.3 67 13.5 C 73 14 72 22.5 62 29 Z"
              fill="none"
              stroke={ink}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M 158 29 C 148 22.5 147 14 153 13.5 C 155.8 13.3 157.3 15.2 158 17 C 158.7 15.2 160.2 13.3 163 13.5 C 169 14 168 22.5 158 29 Z"
              fill="none"
              stroke={ink}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </g>
          <path d="M 102 24.5 Q 106 28.5 110 24.5 Q 114 28.5 118 24.5" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {emotion === "sleepy" && (
        <g>
          {[15, 20.5, 26].map((y) => (
            <g key={y}>
              <line x1="51" y1={y} x2="73" y2={y} stroke={ink} strokeWidth="2.1" strokeLinecap="round" />
              <line x1="147" y1={y} x2="169" y2={y} stroke={ink} strokeWidth="2.1" strokeLinecap="round" />
            </g>
          ))}
          <path d="M 103 24.5 Q 106.5 27.5 110 24.5 Q 113.5 27.5 117 24.5" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <text x="176" y="16" fill={ink} fontSize="8" fontFamily="var(--font-mono)" className="animate-notch-float">
            z
          </text>
        </g>
      )}

      {emotion === "shock" && (
        <g>
          <g transform={eyeOffset}>
            <circle cx="62" cy="21" r="10.2" fill="none" stroke={ink} strokeWidth="2.6" />
            <circle cx={62 + gx * 0.55} cy={21 + gy * 0.55} r="2.7" fill={ink} />
            <circle cx="158" cy="21" r="10.2" fill="none" stroke={ink} strokeWidth="2.6" />
            <circle cx={158 + gx * 0.55} cy={21 + gy * 0.55} r="2.7" fill={ink} />
          </g>
          <path d="M 105 27.5 L 110 19.5 L 115 27.5 Z" fill="none" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="42" y1="14" x2="46" y2="17" stroke="var(--aura-shock)" strokeWidth="2" strokeLinecap="round" />
          <line x1="178" y1="14" x2="174" y2="17" stroke="var(--aura-shock)" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}