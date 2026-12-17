"use client";

type LogoVariant = "mark" | "wordmark" | "lockup";
type LogoTone = "light" | "dark";

interface HomeInspectorLogoProps {
  variant?: LogoVariant;
  tone?: LogoTone;
  className?: string;
  alt?: string;
  priority?: boolean;
}

const BRAND_ASSETS: Record<
  LogoVariant,
  { light: string; dark: string; width: number; height: number; defaultClass: string }
> = {
  mark: {
    light: "/pitch/brand/homeinspector-mark-light.png",
    dark: "/pitch/brand/homeinspector-mark-dark.png",
    width: 429,
    height: 247,
    defaultClass: "h-7 w-auto",
  },
  wordmark: {
    light: "/pitch/brand/homeinspector-wordmark-light.png",
    dark: "/pitch/brand/homeinspector-wordmark-dark.png",
    width: 756,
    height: 109,
    defaultClass: "h-6 w-auto",
  },
  lockup: {
    light: "/pitch/brand/homeinspector-lockup-light.png",
    dark: "/pitch/brand/homeinspector-lockup-dark.png",
    width: 991,
    height: 130,
    defaultClass: "h-7 w-auto",
  },
};

export default function HomeInspectorLogo({
  variant = "lockup",
  tone = "dark",
  className,
  alt = "HomeInspector",
  priority = false,
}: HomeInspectorLogoProps) {
  const meta = BRAND_ASSETS[variant];
  const src = tone === "light" ? meta.light : meta.dark;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={meta.width}
      height={meta.height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={`select-none object-contain ${className || meta.defaultClass}`}
    />
  );
}
