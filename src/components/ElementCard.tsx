import { Element, getGroupColor } from "@/data/elements";
import { cn } from "@/lib/utils";

interface ElementCardProps {
  element: Element;
  onClick: (element: Element) => void;
}

const ElementCard = ({ element, onClick }: ElementCardProps) => {
  return (
    <button
      onClick={() => onClick(element)}
      className={cn(
        "element-card w-full aspect-square p-1.5 sm:p-2 flex flex-col items-center justify-center",
        "bg-card/80 backdrop-blur-sm",
        "group"
      )}
    >
      <span className="text-[10px] sm:text-xs text-muted-foreground font-mono">
        {element.atomicNumber}
      </span>
      <span
        className={cn(
          "text-xl sm:text-2xl md:text-3xl font-bold transition-transform duration-300",
          "group-hover:scale-110"
        )}
        style={{
          color: `hsl(var(--group-${element.group}))`,
        }}
      >
        {element.symbol}
      </span>
      <span className="text-[8px] sm:text-[10px] text-muted-foreground truncate w-full text-center">
        {element.name}
      </span>
    </button>
  );
};

export default ElementCard;
