"use client";

const CATEGORIES = ["전체", "심리", "상담", "특수교육", "사회복지", "유아교육", "교육학"];

interface CategoryTabsProps {
  active: string;
  onChange: (cat: string) => void;
}

export default function CategoryTabs({ active, onChange }: CategoryTabsProps) {
  return (
    <div className="flex flex-wrap gap-1">
      {CATEGORIES.map((cat) => {
        const isActive = cat === active || (cat === "전체" && active === "");
        return (
          <button
            key={cat}
            onClick={() => onChange(cat === "전체" ? "" : cat)}
            className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
              isActive
                ? "bg-[#F4D045] border-[#F4D045] text-[#333] font-semibold"
                : "bg-white border-[#DDDDDD] text-[#555] hover:border-[#F4D045]"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
