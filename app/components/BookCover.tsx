// 카테고리별 컬러 SVG 플레이스홀더 (표지 이미지 없음)

const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  심리:     { bg: "#E8D5F5", text: "#7B2FBE" },
  상담:     { bg: "#D5EAF5", text: "#1E6FA3" },
  특수교육: { bg: "#D5F5E3", text: "#1A7A4A" },
  사회복지: { bg: "#FDE8CC", text: "#C26A0A" },
  유아교육: { bg: "#FDECEA", text: "#C0392B" },
  교육학:   { bg: "#EAF0FB", text: "#2455B8" },
};

const DEFAULT_COLOR = { bg: "#F0F0F0", text: "#555555" };

interface BookCoverProps {
  category: string;
  title: string;
  className?: string;
}

export default function BookCover({ category, title, className = "" }: BookCoverProps) {
  const { bg, text } = CATEGORY_COLORS[category] ?? DEFAULT_COLOR;
  const initials = title.slice(0, 2);

  return (
    <svg
      viewBox="0 0 120 160"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label={`${title} 표지`}
    >
      {/* 책 배경 */}
      <rect width="120" height="160" rx="4" fill={bg} />
      {/* 책 등 라인 */}
      <rect x="0" y="0" width="10" height="160" rx="4" fill={text} opacity="0.3" />
      {/* 책 아이콘 */}
      <text
        x="65"
        y="78"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="28"
        fontWeight="700"
        fill={text}
        opacity="0.7"
        fontFamily="serif"
      >
        {initials}
      </text>
      {/* 카테고리 라벨 */}
      <rect x="20" y="120" width="80" height="20" rx="10" fill={text} opacity="0.15" />
      <text
        x="60"
        y="130"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="10"
        fill={text}
        fontFamily="sans-serif"
      >
        {category}
      </text>
    </svg>
  );
}
