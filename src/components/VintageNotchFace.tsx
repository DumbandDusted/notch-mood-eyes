import type { NotchEmotionId } from "@/lib/notch-emotions";

interface VintageNotchFaceProps {
  emotion: NotchEmotionId;
  gazeX: number;
  gazeY: number;
  isBlinking: boolean;
}

function PiePupil({
  cx,
  cy,
  r,
  gx,
  gy,
  ink,
  wedgeDir = 1,
}: {
  cx: number;
  cy: number;
  r: number;
  gx: number;
  gy: number;
  ink: string;
  wedgeDir?: 1 | -1;
}) {
  const px = cx + gx;
  const py = cy + gy;
  const angle = wedgeDir * (22 + gx * 6);
  return (
    <g transform={`translate(${px.toFixed(2)}, ${py.toFixed(2)}) rotate(${angle.toFixed(1)})`}>
      <circle cx="0" cy="0" r={r} fill="var(--notch)" />
      <path d={`M 0 0 L ${r + 0.6} ${-r * 0.62} L ${r + 0.6} ${r * 0.25} Z`} fill={ink} />
    </g>
  );
}

export function VintageNotchFace({ emotion, gazeX, gazeY, isBlinking }: VintageNotchFaceProps) {
  const ink = "var(--vintage-ink)";
  const sepia = "var(--vintage-sepia)";
  const bg = "var(--notch)";

  const gx = gazeX * 2.4;
  const gy = gazeY * 1.8;
  const headShift = `translate(${(gazeX * 1.5).toFixed(2)}, ${(gazeY * 0.9).toFixed(2)}) rotate(${(gazeX * 3.8).toFixed(2)}, 44, 20)`;
  const snoutShift = `translate(${(gazeX * 2.1).toFixed(2)}, ${(gazeY * 1.1).toFixed(2)})`;
  const mouthShift = `translate(${(gazeX * 1.2).toFixed(2)}, ${(gazeY * 0.7).toFixed(2)})`;

  const bodyClass =
    emotion === "angry"
      ? "animate-notch-angry"
      : emotion === "crying"
        ? "animate-vintage-sob"
        : emotion === "shock"
          ? "animate-vintage-shock"
          : emotion === "sleepy"
            ? "animate-vintage-breathe"
            : emotion === "blank"
              ? ""
              : "animate-vintage-bounce";

  const renderSnout = (cy = 22.8) => (
    <g transform={snoutShift}>
      <g className="animate-vintage-snout">
        <ellipse cx="44" cy={cy} rx="2.6" ry="1.65" fill={ink} stroke={bg} strokeWidth="0.8" />
        <circle cx="43.2" cy={cy - 0.5} r="0.55" fill={bg} />
      </g>
    </g>
  );

  return (
    <svg viewBox="0 0 88 38" className="h-9 w-full select-none overflow-visible" aria-hidden="true">
      <g transform={headShift}>
        <g className={bodyClass}>
          {emotion === "calm-round" && (
            <g>
              <g className="animate-vintage-brow">
                <path d="M 27 6.2 Q 34 2.4 40 5.8" fill="none" stroke={ink} strokeWidth="1.9" strokeLinecap="round" />
                <path d="M 48 5.8 Q 54 2.4 61 6.2" fill="none" stroke={ink} strokeWidth="1.9" strokeLinecap="round" />
              </g>
              {isBlinking ? (
                <>
                  <path d="M 26 16.5 Q 34.5 11.5 42 16.5" fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M 46 16.5 Q 53.5 11.5 62 16.5" fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <ellipse cx="34.5" cy="15.2" rx="7.6" ry="8.4" fill={ink} stroke={bg} strokeWidth="1.1" />
                  <ellipse cx="53.5" cy="15.2" rx="7.6" ry="8.4" fill={ink} stroke={bg} strokeWidth="1.1" />
                  <PiePupil cx={35.2} cy={15.6} r={4.3} gx={gx} gy={gy} ink={ink} wedgeDir={1} />
                  <PiePupil cx={52.8} cy={15.6} r={4.3} gx={gx} gy={gy} ink={ink} wedgeDir={1} />
                </>
              )}
              {renderSnout(22.6)}
              <g transform={mouthShift}>
                <g className="animate-vintage-mouth">
                  <path d="M 33.5 26.8 Q 44 33.4 54.5 26.8" fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round" />
                  <path d="M 32.3 25.5 Q 34 27.6 35.2 26.2" fill="none" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
                  <path d="M 55.7 25.5 Q 54 27.6 52.8 26.2" fill="none" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
                </g>
              </g>
            </g>
          )}

          {emotion === "calm-sleek" && (
            <g>
              <g className="animate-vintage-brow">
                <path d="M 25.5 7.5 Q 34 4.8 41.5 7.8" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M 46.5 7.8 Q 54 4.8 62.5 7.5" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
              </g>
              {isBlinking ? (
                <>
                  <line x1="26" y1="16" x2="41.5" y2="16" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
                  <line x1="46.5" y1="16" x2="62" y2="16" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <path d="M 26 12.2 L 42 12.2 A 8 7.5 0 0 1 26 12.2 Z" fill={ink} />
                  <path d="M 46 12.2 L 62 12.2 A 8 7.5 0 0 1 46 12.2 Z" fill={ink} />
                  <PiePupil cx={35.5} cy={15.2} r={3.4} gx={gx * 0.85} gy={Math.max(0, gy * 0.45)} ink={ink} />
                  <PiePupil cx={55.5} cy={15.2} r={3.4} gx={gx * 0.85} gy={Math.max(0, gy * 0.45)} ink={ink} />
                  <line x1="24.5" y1="12.2" x2="63.5" y2="12.2" stroke={ink} strokeWidth="1.9" strokeLinecap="round" />
                </>
              )}
              {renderSnout(22.4)}
              <g transform={mouthShift}>
                <path d="M 35 28.5 Q 45 31.2 55 25.8" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
                <path d="M 54.4 24.4 Q 56.2 25.8 55 27.4" fill="none" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
              </g>
            </g>
          )}

          {emotion === "whistle" && (
            <g>
              <g className="animate-vintage-brow">
                <path d="M 26 7.5 Q 34 3.2 41 7.2" fill="none" stroke={ink} strokeWidth="1.9" strokeLinecap="round" />
                <path d="M 47 5.2 Q 54.5 1.8 62 6.2" fill="none" stroke={ink} strokeWidth="1.9" strokeLinecap="round" />
              </g>
              <ellipse cx="34.5" cy="15.2" rx="7.2" ry="7.4" fill={ink} />
              <ellipse cx="53.5" cy="15.2" rx="7.2" ry="7.4" fill={ink} />
              <PiePupil cx={36.2} cy={14.8} r={3.7} gx={gx * 0.7} gy={gy * 0.5} ink={ink} />
              <PiePupil cx={55.2} cy={14.8} r={3.7} gx={gx * 0.7} gy={gy * 0.5} ink={ink} />
              {renderSnout(22.6)}
              <g transform={mouthShift} className="animate-vintage-mouth">
                <path d="M 42 25.8 C 46.8 25.8 46.8 28.6 43 28.9 C 47.2 29.3 47.2 32.3 42 32.3" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
              </g>
              <g className="animate-vintage-note">
                <path d="M 65 25 L 65 17.5 L 70.5 16 L 70.5 23" fill="none" stroke={sepia} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="63.6" cy="25.2" r="1.7" fill={sepia} />
                <circle cx="69.1" cy="23.2" r="1.7" fill={sepia} />
              </g>
            </g>
          )}

          {emotion === "crying" && (
            <g>
              <path d="M 26 8.5 Q 34 5 41 9.8" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
              <path d="M 62 8.5 Q 54 5 47 9.8" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
              <ellipse cx="34.5" cy="15.4" rx="7.2" ry="6.8" fill={ink} />
              <ellipse cx="53.5" cy="15.4" rx="7.2" ry="6.8" fill={ink} />
              <PiePupil cx={34.5} cy={16.5} r={3.5} gx={0} gy={0.8} ink={ink} />
              <PiePupil cx={53.5} cy={16.5} r={3.5} gx={0} gy={0.8} ink={ink} />
              <ellipse cx="29" cy="22.8" rx="1.5" ry="2.4" fill={sepia} className="animate-notch-tear" />
              <ellipse cx="59" cy="22.8" rx="1.5" ry="2.4" fill={sepia} className="animate-notch-tear-delayed" />
              {renderSnout(22.2)}
              <g className="animate-vintage-mouth">
                <path d="M 35 30.8 Q 39.5 26.2 44 27.6 Q 48.5 26.2 53 30.8 Q 44 34 35 30.8 Z" fill={ink} />
                <path d="M 37.5 30.4 Q 44 28.4 50.5 30.4" fill="none" stroke={bg} strokeWidth="1.3" strokeLinecap="round" />
              </g>
            </g>
          )}

          {emotion === "angry" && (
            <g>
              <path d="M 24.5 9.2 L 42.5 14.5 A 8.4 7.8 0 0 1 25 13 Z" fill={ink} />
              <path d="M 63.5 9.2 L 45.5 14.5 A 8.4 7.8 0 0 0 63 13 Z" fill={ink} />
              <PiePupil cx={35.2} cy={15.6} r={3.4} gx={0.6} gy={0.4} ink={ink} />
              <PiePupil cx={52.8} cy={15.6} r={3.4} gx={-0.6} gy={0.4} ink={ink} wedgeDir={-1} />
              <path d="M 23.5 7.5 L 43 13.8" fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
              <path d="M 64.5 7.5 L 45 13.8" fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
              {renderSnout(22.2)}
              <rect x="33.5" y="26.2" width="21" height="6.2" rx="2.8" fill={ink} />
              <line x1="34" y1="29.3" x2="54" y2="29.3" stroke={bg} strokeWidth="1.2" />
              <line x1="39.5" y1="26.2" x2="39.5" y2="32.4" stroke={bg} strokeWidth="1.1" />
              <line x1="44" y1="26.2" x2="44" y2="32.4" stroke={bg} strokeWidth="1.1" />
              <line x1="48.5" y1="26.2" x2="48.5" y2="32.4" stroke={bg} strokeWidth="1.1" />
              <g className="animate-notch-vein" stroke="var(--vintage-aura-angry)" strokeWidth="1.6" fill="none" strokeLinecap="round">
                <path d="M 68 6 Q 66.2 9.5 68.5 12" />
                <path d="M 73 7.5 Q 71.2 10.5 73.2 13" />
              </g>
            </g>
          )}

          {emotion === "blep" && (
            <g>
              <g className="animate-vintage-brow">
                <path d="M 26 7 Q 34 3 41 7" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M 47 7 Q 54 3 62 7" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
              </g>
              <path d="M 26.5 17.5 Q 34.5 9.5 41.5 17.5" fill="none" stroke={ink} strokeWidth="2.8" strokeLinecap="round" />
              <path d="M 46.5 17.5 Q 53.5 9.5 61.5 17.5" fill="none" stroke={ink} strokeWidth="2.8" strokeLinecap="round" />
              {renderSnout(21.8)}
              <path d="M 33 26.2 Q 44 30.8 55 26.2" fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round" />
              <g className="animate-notch-blep">
                <path d="M 40 27.8 L 40 32.8 C 40 35.6 48 35.6 48 32.8 L 48 27.8 Z" fill="var(--vintage-aura-love)" />
                <line x1="44" y1="28.2" x2="44" y2="33.4" stroke={bg} strokeWidth="1.1" strokeLinecap="round" />
              </g>
            </g>
          )}

          {emotion === "dizzy" && (
            <g>
              <ellipse cx="34.5" cy="15.2" rx="7.5" ry="7.8" fill={ink} />
              <ellipse cx="53.5" cy="15.2" rx="7.5" ry="7.8" fill={ink} />
              <g className="animate-notch-spiral">
                <path d="M 34.5 15.2 m 0 -4.8 a 4.8 4.8 0 1 1 -4.4 3 a 3.1 3.1 0 1 1 3 2.1 a 1.6 1.6 0 1 1 -1.2 -1.2" fill="none" stroke={bg} strokeWidth="1.6" strokeLinecap="round" />
              </g>
              <g className="animate-notch-spiral-reverse">
                <path d="M 53.5 15.2 m 0 -4.8 a 4.8 4.8 0 1 0 4.4 3 a 3.1 3.1 0 1 0 -3 2.1 a 1.6 1.6 0 1 0 1.2 -1.2" fill="none" stroke={bg} strokeWidth="1.6" strokeLinecap="round" />
              </g>
              {renderSnout(22.6)}
              <path d="M 34 29 Q 37.5 26.4 40.5 29 Q 44 31.6 47.5 29 Q 50.5 26.4 54 29" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
            </g>
          )}

          {emotion === "blank" && (
            <g>
              <ellipse cx="34.5" cy="15.5" rx="7.2" ry="7.2" fill={ink} />
              <ellipse cx="53.5" cy="15.5" rx="7.2" ry="7.2" fill={ink} />
              <PiePupil cx={34.5} cy={17.2} r={2.6} gx={gx * 0.5} gy={0} ink={ink} />
              <PiePupil cx={53.5} cy={17.2} r={2.6} gx={gx * 0.5} gy={0} ink={ink} />
              <path d="M 27 14.5 Q 34.5 16.4 42 14.5 L 42 8 L 27 8 Z" fill={bg} />
              <path d="M 46 14.5 Q 53.5 16.4 61 14.5 L 61 8 L 46 8 Z" fill={bg} />
              <path d="M 26.5 14.5 Q 34.5 16.5 42 14.5" fill="none" stroke={ink} strokeWidth="1.9" strokeLinecap="round" />
              <path d="M 46 14.5 Q 53.5 16.5 61.5 14.5" fill="none" stroke={ink} strokeWidth="1.9" strokeLinecap="round" />
              {renderSnout(22.8)}
              <line x1="36" y1="29.5" x2="52" y2="29.5" stroke={ink} strokeWidth="2" strokeLinecap="round" />
            </g>
          )}

          {emotion === "crown" && (
            <g>
              <path d="M 36.5 7.5 L 38 2.2 L 41.2 5.4 L 44 1.5 L 46.8 5.4 L 50 2.2 L 51.5 7.5 Z" fill={sepia} className="animate-vintage-brow" />
              <ellipse cx="34.5" cy="16.4" rx="6.8" ry="8.4" fill={ink} />
              <ellipse cx="53.5" cy="16.4" rx="6.8" ry="8.4" fill={ink} />
              <PiePupil cx={35.2} cy={17} r={3.9} gx={gx * 0.8} gy={gy * 0.7} ink={ink} />
              <PiePupil cx={52.8} cy={17} r={3.9} gx={gx * 0.8} gy={gy * 0.7} ink={ink} />
              {renderSnout(23.2)}
              <path d="M 33.5 27.6 Q 44 33.8 54.5 27.6" fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round" />
            </g>
          )}

          {emotion === "hearts" && (
            <g>
              <g className="animate-vintage-brow">
                <path d="M 26 6.2 Q 34 2.5 40.5 6" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M 47.5 6 Q 54 2.5 62 6.2" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
              </g>
              <ellipse cx="34.5" cy="15.2" rx="7.6" ry="8" fill={ink} />
              <ellipse cx="53.5" cy="15.2" rx="7.6" ry="8" fill={ink} />
              <g transform={`translate(${(gx * 0.75).toFixed(2)}, ${(gy * 0.6).toFixed(2)})`} className="animate-notch-love">
                <path d="M 34.5 19.6 C 34.5 19.6 29.8 16.5 29.8 13.7 C 29.8 11.9 31.3 11 32.7 11.4 C 33.6 11.6 34.2 12.2 34.5 12.9 C 34.8 12.2 35.4 11.6 36.3 11.4 C 37.7 11 39.2 11.9 39.2 13.7 C 39.2 16.5 34.5 19.6 34.5 19.6 Z" fill="var(--vintage-aura-love)" />
                <path d="M 53.5 19.6 C 53.5 19.6 48.8 16.5 48.8 13.7 C 48.8 11.9 50.3 11 51.7 11.4 C 52.6 11.6 53.2 12.2 53.5 12.9 C 53.8 12.2 54.4 11.6 55.3 11.4 C 56.7 11 58.2 11.9 58.2 13.7 C 58.2 16.5 53.5 19.6 53.5 19.6 Z" fill="var(--vintage-aura-love)" />
              </g>
              {renderSnout(22.8)}
              <path d="M 35 27.2 Q 44 33.2 53 27.2" fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round" />
            </g>
          )}

          {emotion === "sleepy" && (
            <g>
              <path d="M 26.5 16.2 Q 34.5 21 41.5 16.2" fill="none" stroke={ink} strokeWidth="2.3" strokeLinecap="round" />
              <path d="M 46.5 16.2 Q 53.5 21 61.5 16.2" fill="none" stroke={ink} strokeWidth="2.3" strokeLinecap="round" />
              <path d="M 28 11.2 Q 34.5 8.8 40.5 11.2" fill="none" stroke={ink} strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
              <path d="M 47.5 11.2 Q 53.5 8.8 60 11.2" fill="none" stroke={ink} strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
              {renderSnout(22.4)}
              <ellipse cx="44" cy="29.4" rx="2.7" ry="3.2" fill="none" stroke={ink} strokeWidth="1.8" className="animate-vintage-mouth" />
              <text x="64" y="13" fill={sepia} fontSize="7.5" fontWeight="700" className="animate-vintage-note">z</text>
            </g>
          )}

          {emotion === "shock" && (
            <g>
              <path d="M 25.5 4.8 Q 34 0.5 41 4.8" fill="none" stroke={ink} strokeWidth="1.9" strokeLinecap="round" />
              <path d="M 47 4.8 Q 54 0.5 62.5 4.8" fill="none" stroke={ink} strokeWidth="1.9" strokeLinecap="round" />
              <ellipse cx="34" cy="14.6" rx="8.2" ry="8.6" fill={ink} />
              <ellipse cx="54" cy="14.6" rx="8.2" ry="8.6" fill={ink} />
              <PiePupil cx={34} cy={14.6} r={2.4} gx={gx * 0.55} gy={gy * 0.55} ink={ink} />
              <PiePupil cx={54} cy={14.6} r={2.4} gx={gx * 0.55} gy={gy * 0.55} ink={ink} />
              {renderSnout(22.2)}
              <ellipse cx="44" cy="30.2" rx="4.6" ry="5.2" fill={ink} />
              <ellipse cx="44" cy="30.6" rx="2.9" ry="3.4" fill={bg} />
              <g stroke={sepia} strokeWidth="1.8" strokeLinecap="round" className="animate-notch-float">
                <line x1="69" y1="6" x2="69" y2="14" />
                <circle cx="69" cy="17.5" r="0.9" fill={sepia} />
              </g>
            </g>
          )}
        </g>
      </g>
    </svg>
  );
}