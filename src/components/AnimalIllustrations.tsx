import React from 'react';

interface IllustrationProps {
  className?: string;
}

const OUTLINE = '#3A2E2A';

export const CicaIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    {/* Ears */}
    <path d="M 24 50 L 22 18 L 48 34 Z" fill="#FFA94D" stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M 96 50 L 98 18 L 72 34 Z" fill="#FFA94D" stroke={OUTLINE} strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M 28 45 L 27 26 L 43 36 Z" fill="#FFB8C6" />
    <path d="M 92 45 L 93 26 L 77 36 Z" fill="#FFB8C6" />
    {/* Head */}
    <ellipse cx="60" cy="64" rx="40" ry="35" fill="#FFB86C" stroke={OUTLINE} strokeWidth="3.5" />
    {/* Forehead tabby stripes */}
    <path d="M 60 31 L 60 42" stroke="#E07A22" strokeWidth="4" strokeLinecap="round" />
    <path d="M 48 33 L 50 42" stroke="#E07A22" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M 72 33 L 70 42" stroke="#E07A22" strokeWidth="3.5" strokeLinecap="round" />
    {/* Cheek cream patch */}
    <ellipse cx="60" cy="75" rx="22" ry="16" fill="#FFF3E0" />
    {/* Eyes */}
    <circle cx="43" cy="59" r="6" fill={OUTLINE} />
    <circle cx="77" cy="59" r="6" fill={OUTLINE} />
    <circle cx="45" cy="57" r="2.2" fill="#FFFFFF" />
    <circle cx="79" cy="57" r="2.2" fill="#FFFFFF" />
    {/* Cheeks */}
    <ellipse cx="33" cy="70" rx="6" ry="3.5" fill="#FF8FA3" opacity="0.7" />
    <ellipse cx="87" cy="70" rx="6" ry="3.5" fill="#FF8FA3" opacity="0.7" />
    {/* Pink Nose & Mouth */}
    <path d="M 55 68 L 65 68 L 60 74 Z" fill="#FF6B8B" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
    <path d="M 60 74 Q 54 81 49 77" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
    <path d="M 60 74 Q 66 81 71 77" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
    {/* Whiskers */}
    <path d="M 15 62 L 32 65 M 14 71 L 32 71 M 17 80 L 33 76" stroke={OUTLINE} strokeWidth="2.4" strokeLinecap="round" />
    <path d="M 105 62 L 88 65 M 106 71 L 88 71 M 103 80 L 87 76" stroke={OUTLINE} strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export const KutyaIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    {/* Floppy Ears */}
    <ellipse cx="23" cy="60" rx="13" ry="25" transform="rotate(14 23 60)" fill="#8D5524" stroke={OUTLINE} strokeWidth="3.5" />
    <ellipse cx="97" cy="60" rx="13" ry="25" transform="rotate(-14 97 60)" fill="#8D5524" stroke={OUTLINE} strokeWidth="3.5" />
    {/* Head */}
    <ellipse cx="60" cy="58" rx="35" ry="33" fill="#E0A96D" stroke={OUTLINE} strokeWidth="3.5" />
    {/* Spot around one eye */}
    <circle cx="43" cy="52" r="12" fill="#A66A38" opacity="0.85" />
    {/* Muzzle */}
    <ellipse cx="60" cy="70" rx="20" ry="15" fill="#FFF3E2" />
    {/* Eyes */}
    <circle cx="44" cy="52" r="5.8" fill={OUTLINE} />
    <circle cx="76" cy="52" r="5.8" fill={OUTLINE} />
    <circle cx="46" cy="50" r="2.1" fill="#FFFFFF" />
    <circle cx="78" cy="50" r="2.1" fill="#FFFFFF" />
    {/* Happy Pink Tongue */}
    <path d="M 54 76 L 54 89 A 6 6 0 0 0 66 89 L 66 76 Z" fill="#FF6B8B" stroke={OUTLINE} strokeWidth="2.4" />
    {/* Big Dark Nose */}
    <ellipse cx="60" cy="64" rx="8.5" ry="6" fill={OUTLINE} />
    <ellipse cx="58" cy="62.5" rx="2.5" ry="1.4" fill="#FFFFFF" opacity="0.55" />
    {/* Smile */}
    <path d="M 60 70 Q 52 78 46 74 M 60 70 Q 68 78 74 74" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
    {/* Blue Collar */}
    <path d="M 35 89 Q 60 99 85 89" fill="none" stroke="#2D9CDB" strokeWidth="7" strokeLinecap="round" />
    <circle cx="60" cy="96" r="5" fill="#FFD426" stroke={OUTLINE} strokeWidth="2" />
  </svg>
);

export const LoIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    {/* Dark flowing mane */}
    <path d="M 46 22 Q 25 22 22 46 Q 16 68 24 88 L 42 82 Z" fill="#3D261C" stroke={OUTLINE} strokeWidth="3.2" strokeLinejoin="round" />
    {/* Ears */}
    <path d="M 40 34 L 35 14 L 52 27 Z" fill="#A9643B" stroke={OUTLINE} strokeWidth="3.2" strokeLinejoin="round" />
    <path d="M 80 34 L 85 14 L 68 27 Z" fill="#A9643B" stroke={OUTLINE} strokeWidth="3.2" strokeLinejoin="round" />
    <path d="M 41 30 L 38 19 L 49 27 Z" fill="#E8B49A" />
    <path d="M 79 30 L 82 19 L 71 27 Z" fill="#E8B49A" />
    {/* Neck */}
    <path d="M 36 74 L 30 105 L 90 105 L 84 74 Z" fill="#A9643B" stroke={OUTLINE} strokeWidth="3.2" strokeLinejoin="round" />
    {/* Long Horse Head */}
    <path d="M 36 44 Q 36 24 60 24 Q 84 24 84 44 L 80 82 Q 78 96 60 96 Q 42 96 40 82 Z" fill="#B86F43" stroke={OUTLINE} strokeWidth="3.5" />
    {/* Mane Forelock */}
    <path d="M 52 22 Q 60 38 68 24 Q 62 18 52 22 Z" fill="#3D261C" stroke={OUTLINE} strokeWidth="2.5" />
    {/* White Blaze on forehead */}
    <path d="M 60 32 L 66 64 L 54 64 Z" fill="#FFFDF9" />
    {/* Light Muzzle */}
    <ellipse cx="60" cy="80" rx="20" ry="15" fill="#E6B89C" stroke={OUTLINE} strokeWidth="2.8" />
    {/* Nostrils */}
    <ellipse cx="52" cy="77" rx="3" ry="4.2" transform="rotate(-15 52 77)" fill={OUTLINE} />
    <ellipse cx="68" cy="77" rx="3" ry="4.2" transform="rotate(15 68 77)" fill={OUTLINE} />
    {/* Gentle Smile */}
    <path d="M 52 87 Q 60 92 68 87" fill="none" stroke={OUTLINE} strokeWidth="2.6" strokeLinecap="round" />
    {/* Eyes */}
    <circle cx="46" cy="49" r="5" fill={OUTLINE} />
    <circle cx="74" cy="49" r="5" fill={OUTLINE} />
    <circle cx="47.5" cy="47.2" r="1.8" fill="#FFFFFF" />
    <circle cx="75.5" cy="47.2" r="1.8" fill="#FFFFFF" />
  </svg>
);

export const BociIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    {/* Horns */}
    <path d="M 35 30 Q 25 14 38 14 Q 42 20 44 26 Z" fill="#F4D35E" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
    <path d="M 85 30 Q 95 14 82 14 Q 78 20 76 26 Z" fill="#F4D35E" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
    {/* Ears */}
    <ellipse cx="22" cy="43" rx="12" ry="7" transform="rotate(-20 22 43)" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3.2" />
    <ellipse cx="98" cy="43" rx="12" ry="7" transform="rotate(20 98 43)" fill="#2D2A32" stroke={OUTLINE} strokeWidth="3.2" />
    {/* Head */}
    <ellipse cx="60" cy="56" rx="34" ry="32" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3.5" />
    {/* Cow Spots */}
    <path d="M 65 25 Q 92 28 91 55 Q 72 52 67 42 Q 62 32 65 25 Z" fill="#2D2A32" />
    <ellipse cx="36" cy="45" rx="10" ry="11" fill="#2D2A32" />
    {/* Eyes */}
    <circle cx="44" cy="48" r="5" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.2" />
    <circle cx="44" cy="48" r="2.8" fill={OUTLINE} />
    <circle cx="76" cy="48" r="5" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.2" />
    <circle cx="76" cy="48" r="2.8" fill={OUTLINE} />
    {/* Big Pink Snout */}
    <ellipse cx="60" cy="74" rx="28" ry="18" fill="#FFB3C6" stroke={OUTLINE} strokeWidth="3.2" />
    <ellipse cx="48" cy="71" rx="3.5" ry="4.5" transform="rotate(-18 48 71)" fill={OUTLINE} />
    <ellipse cx="72" cy="71" rx="3.5" ry="4.5" transform="rotate(18 72 71)" fill={OUTLINE} />
    <path d="M 52 82 Q 60 88 68 82" fill="none" stroke={OUTLINE} strokeWidth="2.6" strokeLinecap="round" />
    {/* Cowbell */}
    <path d="M 42 93 Q 60 99 78 93" fill="none" stroke="#E63946" strokeWidth="5.5" strokeLinecap="round" />
    <path d="M 53 96 L 67 96 L 70 107 L 50 107 Z" fill="#FFD426" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
  </svg>
);

export const KacsaIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    {/* Blue Pond Water */}
    <ellipse cx="60" cy="96" rx="44" ry="11" fill="#6EC6FF" opacity="0.7" />
    <path d="M 24 96 Q 42 91 60 96 Q 78 101 96 96" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    {/* Plump Yellow Duck Body */}
    <ellipse cx="64" cy="75" rx="30" ry="22" fill="#FFE033" stroke={OUTLINE} strokeWidth="3.4" />
    {/* Little Tail pointing up */}
    <path d="M 88 64 L 103 55 L 93 74 Z" fill="#FFE033" stroke={OUTLINE} strokeWidth="3.2" strokeLinejoin="round" />
    {/* Round Duck Head */}
    <circle cx="48" cy="44" r="22" fill="#FFE033" stroke={OUTLINE} strokeWidth="3.4" />
    {/* Cute Head Tuft */}
    <path d="M 46 22 Q 50 12 56 20 Q 62 14 57 24" fill="#FFE033" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    {/* Wing */}
    <path d="M 56 68 Q 78 65 80 79 Q 68 88 53 78 Z" fill="#FFC800" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
    {/* Wide Flat Orange Duck Bill (characteristic!) */}
    <path d="M 30 43 Q 12 43 13 51 Q 14 58 34 55 Z" fill="#FF7A00" stroke={OUTLINE} strokeWidth="3.2" strokeLinejoin="round" />
    <path d="M 16 50 Q 25 52 32 49" fill="none" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
    {/* Eye & Rosy Cheek */}
    <circle cx="42" cy="40" r="4.6" fill={OUTLINE} />
    <circle cx="43.2" cy="38.6" r="1.6" fill="#FFFFFF" />
    <ellipse cx="48" cy="49" rx="4.5" ry="3" fill="#FF8FA3" opacity="0.7" />
  </svg>
);

export const TyukIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    {/* Little Yellow Feet */}
    <path d="M 48 92 L 48 104 M 42 104 L 54 104" stroke="#F4A21D" strokeWidth="4" strokeLinecap="round" />
    <path d="M 72 92 L 72 104 M 66 104 L 78 104" stroke="#F4A21D" strokeWidth="4" strokeLinecap="round" />
    {/* Small rounded low red comb (Hen, not big rooster crest) */}
    <path d="M 42 26 Q 45 16 51 23 Q 56 15 61 24 Q 65 20 65 29 Z" fill="#E63946" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
    {/* Soft Feathered Tail (short & rounded brown) */}
    <path d="M 82 54 Q 100 40 99 58 Q 105 64 91 72 Z" fill="#A65E2E" stroke={OUTLINE} strokeWidth="3.2" strokeLinejoin="round" />
    {/* Plump Warm Brown Hen Body & Head merged silhouette */}
    <path d="M 32 46 Q 32 25 52 25 Q 69 25 71 45 Q 92 50 92 72 Q 92 94 61 94 Q 30 94 30 70 Q 30 57 32 46 Z" fill="#D4884A" stroke={OUTLINE} strokeWidth="3.4" strokeLinejoin="round" />
    {/* Cream Breast Patch */}
    <path d="M 33 65 Q 45 64 50 86 Q 34 86 33 65 Z" fill="#FCE7C8" />
    {/* Round Wing */}
    <ellipse cx="66" cy="70" rx="16" ry="12" transform="rotate(-8 66 70)" fill="#B56A32" stroke={OUTLINE} strokeWidth="2.8" />
    {/* Small Yellow Beak */}
    <path d="M 32 41 L 19 46 L 32 51 Z" fill="#FFB800" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
    {/* Tiny Wattle */}
    <circle cx="32" cy="54" r="3.8" fill="#E63946" stroke={OUTLINE} strokeWidth="2" />
    {/* Eye */}
    <circle cx="44" cy="39" r="4.3" fill={OUTLINE} />
    <circle cx="45.2" cy="37.8" r="1.5" fill="#FFFFFF" />
    {/* Cute little egg next to Mother Hen! */}
    <ellipse cx="94" cy="94" rx="10" ry="13" fill="#FFFDF5" stroke={OUTLINE} strokeWidth="2.8" />
  </svg>
);

export const KakasIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    {/* Legs */}
    <path d="M 52 88 L 50 105 M 44 105 L 55 105" stroke="#FF9F1C" strokeWidth="4" strokeLinecap="round" />
    <path d="M 68 88 L 70 105 M 64 105 L 75 105" stroke="#FF9F1C" strokeWidth="4" strokeLinecap="round" />
    {/* Dramatic Arching Colorful Rooster Tail Feathers! */}
    <path d="M 74 64 Q 108 24 104 54 Q 98 62 82 68 Z" fill="#1B9AAA" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
    <path d="M 76 68 Q 112 38 106 68 Q 98 73 82 74 Z" fill="#2EC4B6" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
    <path d="M 75 72 Q 104 62 99 84 Q 88 85 78 78 Z" fill="#3A5A9B" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
    {/* BIG Spiky Red Cockscomb */}
    <path d="M 33 27 L 30 12 L 41 20 L 45 9 L 53 19 L 61 11 L 60 28 Z" fill="#E63946" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
    {/* Tall Proud Rooster Body */}
    <path d="M 34 40 Q 34 23 49 23 Q 62 23 63 40 L 82 66 Q 86 89 60 90 Q 34 90 34 66 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3.4" strokeLinejoin="round" />
    {/* Golden-Orange Neck Hackles */}
    <path d="M 35 45 L 44 55 L 51 47 L 58 56 L 65 46 L 58 34 L 37 35 Z" fill="#FF9F1C" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
    {/* Colorful Wing */}
    <ellipse cx="62" cy="70" rx="15" ry="10" transform="rotate(-12 62 70)" fill="#E76F51" stroke={OUTLINE} strokeWidth="2.8" />
    {/* Sharp Orange Beak */}
    <path d="M 34 33 L 18 37 L 34 42 Z" fill="#FFB800" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
    {/* Long Red Wattle */}
    <path d="M 32 42 Q 26 55 34 56 Q 40 55 37 43 Z" fill="#E63946" stroke={OUTLINE} strokeWidth="2.5" />
    {/* Eye */}
    <circle cx="44" cy="33" r="4" fill={OUTLINE} />
    <circle cx="45" cy="31.8" r="1.4" fill="#FFFFFF" />
  </svg>
);

export const DisznoIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    {/* Curly Pig Tail */}
    <path d="M 94 74 Q 108 66 104 58 Q 98 54 96 62 Q 104 66 109 58" fill="none" stroke="#FF7AA2" strokeWidth="4.5" strokeLinecap="round" />
    {/* Floppy Pig Ears */}
    <path d="M 27 42 Q 16 18 39 26 L 42 38 Z" fill="#FF8FB1" stroke={OUTLINE} strokeWidth="3.4" strokeLinejoin="round" />
    <path d="M 93 42 Q 104 18 81 26 L 78 38 Z" fill="#FF8FB1" stroke={OUTLINE} strokeWidth="3.4" strokeLinejoin="round" />
    <path d="M 29 37 Q 24 25 36 29 Z" fill="#FF5C8A" />
    <path d="M 91 37 Q 96 25 84 29 Z" fill="#FF5C8A" />
    {/* Round Pink Head */}
    <circle cx="60" cy="62" r="37" fill="#FFA6C1" stroke={OUTLINE} strokeWidth="3.5" />
    {/* Eyes */}
    <circle cx="42" cy="51" r="5" fill={OUTLINE} />
    <circle cx="78" cy="51" r="5" fill={OUTLINE} />
    <circle cx="43.5" cy="49.2" r="1.8" fill="#FFFFFF" />
    <circle cx="79.5" cy="49.2" r="1.8" fill="#FFFFFF" />
    {/* Rosy Cheeks */}
    <ellipse cx="32" cy="65" rx="6" ry="3.8" fill="#FF6B9A" opacity="0.55" />
    <ellipse cx="88" cy="65" rx="6" ry="3.8" fill="#FF6B9A" opacity="0.55" />
    {/* Big Oval Pig Snout */}
    <ellipse cx="60" cy="68" rx="18" ry="13" fill="#FF759F" stroke={OUTLINE} strokeWidth="3.2" />
    <ellipse cx="53" cy="68" rx="3.4" ry="5" fill={OUTLINE} />
    <ellipse cx="67" cy="68" rx="3.4" ry="5" fill={OUTLINE} />
    {/* Smile */}
    <path d="M 48 85 Q 60 93 72 85" fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

export const NyusziIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    {/* Very Long Upright Bunny Ears */}
    <ellipse cx="44" cy="30" rx="10" ry="24" transform="rotate(-8 44 30)" fill="#E8E4EC" stroke={OUTLINE} strokeWidth="3.4" />
    <ellipse cx="76" cy="30" rx="10" ry="24" transform="rotate(8 76 30)" fill="#E8E4EC" stroke={OUTLINE} strokeWidth="3.4" />
    <ellipse cx="44" cy="31" rx="5.2" ry="16" transform="rotate(-8 44 31)" fill="#FFA8C2" />
    <ellipse cx="76" cy="31" rx="5.2" ry="16" transform="rotate(8 76 31)" fill="#FFA8C2" />
    {/* Fluffy Bunny Head */}
    <ellipse cx="60" cy="73" rx="34" ry="29" fill="#F2EFF6" stroke={OUTLINE} strokeWidth="3.5" />
    {/* Eyes */}
    <circle cx="45" cy="67" r="5.2" fill={OUTLINE} />
    <circle cx="75" cy="67" r="5.2" fill={OUTLINE} />
    <circle cx="46.5" cy="65.2" r="1.9" fill="#FFFFFF" />
    <circle cx="76.5" cy="65.2" r="1.9" fill="#FFFFFF" />
    {/* Rosy Cheeks */}
    <ellipse cx="35" cy="77" rx="5.5" ry="3.5" fill="#FF9EBB" opacity="0.7" />
    <ellipse cx="85" cy="77" rx="5.5" ry="3.5" fill="#FF9EBB" opacity="0.7" />
    {/* Cute Buck Teeth */}
    <rect x="55" y="83" width="10" height="7" rx="2.5" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="2.2" />
    <line x1="60" y1="83" x2="60" y2="90" stroke={OUTLINE} strokeWidth="2" />
    {/* Pink Triangle Nose & Mouth */}
    <ellipse cx="60" cy="75" rx="5.5" ry="4" fill="#FF6B9A" stroke={OUTLINE} strokeWidth="2" />
    <path d="M 60 79 Q 54 85 49 81 M 60 79 Q 66 85 71 81" fill="none" stroke={OUTLINE} strokeWidth="2.6" strokeLinecap="round" />
    {/* Whiskers */}
    <path d="M 20 73 L 34 75 M 20 81 L 34 80" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M 100 73 L 86 75 M 100 81 L 86 80" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const LibaIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    {/* Orange Webbed Feet */}
    <path d="M 54 90 L 50 104 L 40 105 M 50 104 L 56 106" fill="none" stroke="#FF6D00" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 70 90 L 70 104 L 62 106 M 70 104 L 78 105" fill="none" stroke="#FF6D00" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    {/* Long Graceful S-Curved White Goose Body & Neck (unmistakably a Goose!) */}
    <path
      d="M 46 28 Q 48 16 37 16 Q 27 16 28 28 Q 30 42 40 58 Q 42 66 44 74 Q 46 92 70 92 Q 96 92 98 73 Q 100 62 84 62 Q 66 62 56 54 Q 44 43 46 28 Z"
      fill="#FFFFFF"
      stroke={OUTLINE}
      strokeWidth="3.4"
      strokeLinejoin="round"
    />
    {/* Wing Outline in Soft Ice-Blue Shading */}
    <path d="M 55 68 Q 78 63 90 73 Q 82 85 60 82 Q 52 78 55 68 Z" fill="#E9F2F9" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
    {/* Long Orange-Red Goose Beak with Knob */}
    <path d="M 28 22 L 10 26 L 28 31 Z" fill="#FF5400" stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round" />
    <circle cx="27" cy="21" r="3.5" fill="#FF5400" stroke={OUTLINE} strokeWidth="2.2" />
    {/* Eye */}
    <circle cx="36" cy="22" r="3.4" fill={OUTLINE} />
    <circle cx="37" cy="21" r="1.2" fill="#FFFFFF" />
  </svg>
);

export const ANIMAL_ILLUSTRATIONS: Record<string, React.FC<IllustrationProps>> = {
  cica: CicaIllustration,
  kutya: KutyaIllustration,
  lo: LoIllustration,
  boci: BociIllustration,
  kacsa: KacsaIllustration,
  tyuk: TyukIllustration,
  kakas: KakasIllustration,
  diszno: DisznoIllustration,
  nyuszi: NyusziIllustration,
  liba: LibaIllustration,
};

export const ColorsThemeIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 220 140" className={className} aria-hidden="true">
    {/* Big Cheerful Rainbow */}
    <path d="M 32 106 A 78 78 0 0 1 188 106" fill="none" stroke="#EF3E36" strokeWidth="14" strokeLinecap="round" />
    <path d="M 46 106 A 64 64 0 0 1 174 106" fill="none" stroke="#FF7A1A" strokeWidth="14" strokeLinecap="round" />
    <path d="M 60 106 A 50 50 0 0 1 160 106" fill="none" stroke="#FFD426" strokeWidth="14" strokeLinecap="round" />
    <path d="M 74 106 A 36 36 0 0 1 146 106" fill="none" stroke="#26B357" strokeWidth="14" strokeLinecap="round" />
    <path d="M 88 106 A 22 22 0 0 1 132 106" fill="none" stroke="#1D8CF8" strokeWidth="14" strokeLinecap="round" />
    {/* Fluffy Clouds at Rainbow Ends */}
    <g fill="#FFFFFF" stroke="#DCE5F2" strokeWidth="3">
      <circle cx="32" cy="108" r="14" />
      <circle cx="48" cy="104" r="16" />
      <circle cx="62" cy="110" r="12" />
      <circle cx="158" cy="110" r="12" />
      <circle cx="172" cy="104" r="16" />
      <circle cx="188" cy="108" r="14" />
    </g>
    {/* Paint Drops Accent */}
    <circle cx="24" cy="40" r="10" fill="#8B46E5" />
    <circle cx="196" cy="42" r="10" fill="#FF69B4" />
    <circle cx="110" cy="108" r="11" fill="#8B46E5" stroke="#FFFFFF" strokeWidth="3" />
  </svg>
);

export const AnimalsThemeIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <div className={`flex items-center justify-center gap-2 ${className}`}>
    <div className="w-[46%] h-full max-h-[130px] flex items-center justify-center -rotate-6">
      <CicaIllustration className="w-full h-full drop-shadow-sm" />
    </div>
    <div className="w-[46%] h-full max-h-[130px] flex items-center justify-center rotate-6">
      <KutyaIllustration className="w-full h-full drop-shadow-sm" />
    </div>
  </div>
);
