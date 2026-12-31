import { cn } from "@/lib/utils";
import type { TechItem } from "@/data/tech";

type TechIconProps = {
  item: TechItem;
  className?: string;
  showLabel?: boolean;
};

const TechIcon = ({ item, className, showLabel = false }: TechIconProps) => {
  if (!item.icon) {
    return showLabel ? (
      <span className="text-xs font-medium text-muted-foreground">
        {item.name}
      </span>
    ) : null;
  }
  return (
    <span
      className="relative inline-flex shrink-0 cursor-default"
      title={item.name}
    >
      <img
        src={item.icon}
        alt={item.name}
        width={20}
        height={20}
        loading="lazy"
        decoding="async"
        className={cn("block", className, item.darkIcon ? "dark:hidden" : "")}
      />
      {item.darkIcon ? (
        <img
          src={item.darkIcon}
          alt={item.name}
          width={20}
          height={20}
          loading="lazy"
          decoding="async"
          className={cn("hidden", className, "dark:block")}
        />
      ) : null}
    </span>
  );
};

export default TechIcon;
