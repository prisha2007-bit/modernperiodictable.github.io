import { Element, getGroupName } from "@/data/elements";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { X, Atom, Zap, Thermometer, Flame, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface ElementModalProps {
  element: Element | null;
  isOpen: boolean;
  onClose: () => void;
}

const ElementModal = ({ element, isOpen, onClose }: ElementModalProps) => {
  if (!element) return null;

  const properties = [
    { icon: Atom, label: "Atomic Radius", value: element.atomicRadius },
    { icon: Zap, label: "Electronegativity", value: element.electronegativity },
    { icon: Thermometer, label: "Melting Point", value: element.meltingPoint },
    { icon: Flame, label: "Boiling Point", value: element.boilingPoint },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg bg-card/95 backdrop-blur-xl border-border/50 animate-zoom-in">
        <DialogHeader className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div
                className="w-20 h-20 rounded-xl flex items-center justify-center text-4xl font-bold shadow-lg"
                style={{
                  backgroundColor: `hsl(var(--group-${element.group}) / 0.2)`,
                  color: `hsl(var(--group-${element.group}))`,
                  boxShadow: `0 0 30px hsl(var(--group-${element.group}) / 0.3)`,
                }}
              >
                {element.symbol}
              </div>
              <div>
                <DialogTitle className="text-2xl font-bold text-foreground">
                  {element.name}
                </DialogTitle>
                <p className="text-sm text-muted-foreground font-mono">
                  Atomic Number: {element.atomicNumber}
                </p>
                <p
                  className="text-xs font-medium mt-1"
                  style={{ color: `hsl(var(--group-${element.group}))` }}
                >
                  {getGroupName(element.group)}
                </p>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Properties Grid */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <Atom className="w-4 h-4" style={{ color: `hsl(var(--group-${element.group}))` }} />
              Periodic Properties
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {properties.map((prop) => (
                <div
                  key={prop.label}
                  className="bg-muted/50 rounded-lg p-3 border border-border/30"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <prop.icon
                      className="w-3.5 h-3.5"
                      style={{ color: `hsl(var(--group-${element.group}))` }}
                    />
                    <span className="text-xs text-muted-foreground">{prop.label}</span>
                  </div>
                  <p className="text-sm font-medium text-foreground font-mono">
                    {prop.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Applications */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4" style={{ color: `hsl(var(--group-${element.group}))` }} />
              Applications & Uses
            </h3>
            <div
              className="bg-muted/30 rounded-lg p-4 border border-border/30"
              style={{
                borderLeftWidth: "3px",
                borderLeftColor: `hsl(var(--group-${element.group}))`,
              }}
            >
              <p className="text-sm text-foreground/90 leading-relaxed">
                {element.applications}
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ElementModal;
