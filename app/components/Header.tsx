import Image from "next/image";
import Link from "next/link";

interface HeaderProps {
  backLink?: boolean;
}

export default function Header({ backLink = false }: HeaderProps) {
  return (
    <header className="bg-[#F4D045] px-6 py-4">
      <div className="max-w-5xl mx-auto flex items-center gap-4">
        <Link href="/">
          <Image
            src="https://www.hakjisa.co.kr/images/logo_gray.png"
            alt="학지사"
            width={120}
            height={40}
            className="h-9 w-auto"
            unoptimized
          />
        </Link>
        {backLink && (
          <Link
            href="/"
            className="ml-auto text-sm text-[#333] hover:text-[#3A82E5]"
          >
            ← 검색으로 돌아가기
          </Link>
        )}
      </div>
    </header>
  );
}
