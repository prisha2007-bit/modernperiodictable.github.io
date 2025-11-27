import PeriodicTable from "@/components/PeriodicTable";
import { Atom } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background py-8 sm:py-12">
      {/* Header */}
      <header className="text-center mb-10 sm:mb-16 px-4">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Atom className="w-8 h-8 sm:w-10 sm:h-10 text-primary animate-glow-pulse" />
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground glow-text">
            Modern Periodic Table
          </h1>
          <Atom className="w-8 h-8 sm:w-10 sm:h-10 text-primary animate-glow-pulse" />
        </div>
        <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
          Explore the s-block and p-block elements. Click on any element to discover its properties and real-world applications.
        </p>
      </header>

      {/* Main Content */}
      <main>
        <PeriodicTable />
      </main>

      {/* Footer */}
      <footer className="text-center mt-12 sm:mt-16 py-6 border-t border-border/30">
        <p className="text-xs text-muted-foreground">
          Interactive Educational Tool • S-Block & P-Block Elements
        </p>
      </footer>
    </div>
  );
};

export default Index;
