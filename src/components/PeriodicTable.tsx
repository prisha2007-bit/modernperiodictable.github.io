import { useState } from "react";
import { elements, Element, getGroupName } from "@/data/elements";
import ElementCard from "./ElementCard";
import ElementModal from "./ElementModal";

const PeriodicTable = () => {
  const [selectedElement, setSelectedElement] = useState<Element | null>(null);

  // Create grid positions for s-block and p-block elements
  const getGridPosition = (element: Element): { col: number; row: number } => {
    const { group, period } = element;
    
    // S-block (Groups 1-2)
    if (group === 1) return { col: 1, row: period };
    if (group === 2) return { col: 2, row: period };
    
    // P-block (Groups 13-18)
    if (group >= 13) return { col: group - 10, row: period };
    
    return { col: 1, row: 1 };
  };

  // Get elements for a specific grid position
  const getElementAt = (col: number, row: number): Element | undefined => {
    return elements.find((el) => {
      const pos = getGridPosition(el);
      return pos.col === col && pos.row === row;
    });
  };

  const groups = [
    { num: 1, name: "1" },
    { num: 2, name: "2" },
    { num: 13, name: "13" },
    { num: 14, name: "14" },
    { num: 15, name: "15" },
    { num: 16, name: "16" },
    { num: 17, name: "17" },
    { num: 18, name: "18" },
  ];

  const legendItems = [
    { group: 1, name: "Alkali Metals" },
    { group: 2, name: "Alkaline Earth" },
    { group: 13, name: "Boron Group" },
    { group: 14, name: "Carbon Group" },
    { group: 15, name: "Nitrogen Group" },
    { group: 16, name: "Chalcogens" },
    { group: 17, name: "Halogens" },
    { group: 18, name: "Noble Gases" },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4">
      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-8">
        {legendItems.map((item) => (
          <div key={item.group} className="flex items-center gap-1.5">
            <div
              className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: `hsl(var(--group-${item.group}))` }}
            />
            <span className="text-[10px] sm:text-xs text-muted-foreground">
              {item.name}
            </span>
          </div>
        ))}
      </div>

      {/* Table Grid */}
      <div className="overflow-x-auto pb-4">
        <div className="min-w-[600px]">
          {/* Group Headers */}
          <div className="grid grid-cols-8 gap-1 sm:gap-2 mb-2">
            {groups.map((g) => (
              <div
                key={g.num}
                className="text-center text-xs sm:text-sm text-muted-foreground font-mono"
              >
                {g.name}
              </div>
            ))}
          </div>

          {/* Element Grid - 6 periods */}
          {[1, 2, 3, 4, 5, 6].map((period) => (
            <div key={period} className="grid grid-cols-8 gap-1 sm:gap-2 mb-1 sm:mb-2">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((col) => {
                const element = getElementAt(col, period);
                
                // Handle special case for period 1 (only H and He)
                if (period === 1 && col >= 3 && col <= 7) {
                  return <div key={`empty-${col}`} className="aspect-square" />;
                }
                
                // Handle gap between s-block and p-block for periods 2-3
                if ((period === 2 || period === 3) && col >= 3 && col <= 2) {
                  return <div key={`empty-${col}`} className="aspect-square" />;
                }

                if (!element) {
                  return <div key={`empty-${col}`} className="aspect-square" />;
                }

                return (
                  <ElementCard
                    key={element.symbol}
                    element={element}
                    onClick={setSelectedElement}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <ElementModal
        element={selectedElement}
        isOpen={!!selectedElement}
        onClose={() => setSelectedElement(null)}
      />
    </div>
  );
};

export default PeriodicTable;
