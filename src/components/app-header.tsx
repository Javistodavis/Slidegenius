"use client";

import { Button } from "@/components/ui/button";
import { AppLogo } from "@/components/app-logo";
import type { Presentation } from "@/lib/types";
import { PrintButton } from "./print-button";
import { FilePlus2 } from "lucide-react";

type AppHeaderProps = {
  presentation: Presentation | null;
  onNewPresentation: () => void;
};

export function AppHeader({
  presentation,
  onNewPresentation,
}: AppHeaderProps) {
  return (
    <header className="flex items-center justify-between p-4 border-b">
      <div className="flex items-center gap-3">
        <AppLogo className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold font-headline tracking-tight">
          SlideGenius
        </h1>
      </div>
      <div className="flex items-center gap-2">
        {presentation && (
          <>
            <Button variant="outline" size="sm" onClick={onNewPresentation}>
              <FilePlus2 className="mr-2 h-4 w-4" />
              New Presentation
            </Button>
            <PrintButton presentation={presentation} />
          </>
        )}
      </div>
    </header>
  );
}
