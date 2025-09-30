"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Settings } from "lucide-react";

type Layout = "image-left" | "image-right";

type CustomizationPanelProps = {
  layout: Layout;
  onLayoutChange: (layout: Layout) => void;
};

export function CustomizationPanel({
  layout,
  onLayoutChange,
}: CustomizationPanelProps) {
  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center gap-2">
            <Settings className="w-6 h-6"/>
            Customize
        </CardTitle>
        <CardDescription>
          Adjust the look and feel of your presentation.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="layout-select">Slide Layout</Label>
          <Select
            value={layout}
            onValueChange={(value: Layout) => onLayoutChange(value)}
          >
            <SelectTrigger id="layout-select">
              <SelectValue placeholder="Select a layout" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="image-left">Image Left</SelectItem>
              <SelectItem value="image-right">Image Right</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
