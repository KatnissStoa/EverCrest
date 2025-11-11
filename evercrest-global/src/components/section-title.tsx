"use client";

import clsx from "clsx";
import { Reveal } from "@/components/animations/reveal";

type SectionTitleProps = {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
};

export const SectionTitle = ({
  title,
  subtitle,
  align = "center",
  className,
}: SectionTitleProps) => {
  return (
    <Reveal
      className={clsx(
        "flex flex-col items-center gap-4 text-center",
        align === "left" && "items-start text-left",
        className
      )}
    >
      <span className="h-1.5 w-12 rounded-full bg-gilded" />
      <h2 className="text-display-l leading-tight text-balance">{title}</h2>
      {subtitle ? (
        <p className="max-w-2xl text-[1.05rem] text-charcoal/75 text-balance">
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
};
