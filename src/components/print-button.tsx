"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import type { Presentation } from "@/lib/types";
import { Printer } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function PrintButton({ presentation }: { presentation: Presentation }) {
  const router = useRouter();
  const { toast } = useToast();

  const handlePrint = () => {
    try {
      localStorage.setItem(
        "presentationForPrint",
        JSON.stringify(presentation)
      );
      router.push("/print");
    } catch (error) {
      console.error("Failed to save presentation to localStorage", error);
      toast({
        variant: "destructive",
        title: "Export Error",
        description:
          "Could not prepare the presentation for export. The data might be too large.",
      });
    }
  };

  return (
    <Button onClick={handlePrint} size="sm">
      <Printer className="mr-2 h-4 w-4" />
      Export to PDF
    </Button>
  );
}
