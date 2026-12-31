import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown02Icon, ArrowRight02Icon, ArrowUpRight01Icon, ArrowLeft02Icon } from "@hugeicons/core-free-icons";

const arrows = {
  down: ArrowDown02Icon,
  right: ArrowRight02Icon,
  external: ArrowUpRight01Icon,
  left: ArrowLeft02Icon,
};

export default function Arrow({ direction = "right" }: { direction?: keyof typeof arrows }) {
  return <HugeiconsIcon icon={arrows[direction]} size={16} aria-hidden="true" className="inline-block shrink-0 align-middle" />;
}
