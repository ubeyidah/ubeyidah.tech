"use client";

import { ComputerIcon, MoonIcon, Sun01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTheme } from "next-themes";
import { RadioGroup } from "radix-ui";
import { useEffect, useState } from "react";

const modes = [
  ["dark", "Dark", MoonIcon],
  ["light", "Light", Sun01Icon],
  ["system", "System", ComputerIcon],
] as const;

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const selected = mounted ? theme ?? "system" : "";
  const index = modes.findIndex(([value]) => value === selected);

  return (
    <RadioGroup.Root aria-label="Color theme" orientation="horizontal" value={selected}
      onValueChange={setTheme} className="relative flex rounded-full bg-muted p-0.5">
      {index >= 0 && (
        <span aria-hidden="true"
          className="pointer-events-none absolute left-0.5 top-0.5 size-8 rounded-full bg-background motion-safe:transition-[transform,background-color] motion-safe:duration-300 motion-safe:ease-out pointer-coarse:size-10"
          style={{ transform: `translateX(${index * 100}%)` }} />
      )}
      {modes.map(([value, label, icon]) => (
        <RadioGroup.Item key={value} value={value} aria-label={label} title={label}
          className="group relative grid size-8 cursor-pointer place-items-center rounded-full hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring data-[state=checked]:text-foreground pointer-coarse:size-10">
          <HugeiconsIcon icon={icon} size={15} aria-hidden="true"
            className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-data-[state=checked]:scale-110" />
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}
