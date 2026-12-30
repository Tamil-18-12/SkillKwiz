import Image from "next/image";

interface BrandLogoProps {
  variant?: "header" | "footer" | "light";
  compact?: boolean;
}

export default function BrandLogo({
  variant = "header",
  compact = false,
}: BrandLogoProps) {
  if (variant === "light") {
    return (
      <div className="inline-flex items-center gap-2.5">
        <Image
          src="/images/logo.png"
          alt="SkillKwiz emblem"
          width={40}
          height={40}
          className="h-9 w-9 object-contain"
          priority
        />
        <div className="flex flex-col leading-tight">
          <span className="text-lg font-extrabold tracking-tight text-[#4b1e6d]">
            SkillKwiz
          </span>
          {!compact && (
            <span className="text-[10px] font-medium text-gray-600">
              How much do you know?
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2.5 rounded-full bg-white/95 px-3 py-1.5 shadow-sm">
      <Image
        src="/images/logo.png"
        alt="SkillKwiz logo"
        width={34}
        height={34}
        className="h-7 w-7 sm:h-8 sm:w-8 object-contain flex-shrink-0"
        priority
      />
      <div className="flex flex-col leading-none text-left">
        <span className="text-sm sm:text-base font-extrabold tracking-tight text-[#042578]">
          Skill<span className="text-[#f73e5d]">Kwiz</span>
        </span>
        {!compact && (
          <span className="hidden sm:block text-[9px] font-medium text-[#335f92] mt-0.5">
            How much do you know?
          </span>
        )}
      </div>
    </div>
  );
}
