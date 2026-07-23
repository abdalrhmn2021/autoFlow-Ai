"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { NODE_REGISTRY } from "@/lib/workflow/registry";
import React, { useEffect, useState } from "react";
import { Node } from "reactflow";

interface NodeConfigPanelProps {
  selectedNode: Node | null;
  onClose: () => void;
  onUpdate: (nodeId: string, data: any) => void;
}

export function NodeConfigPanel({
  selectedNode,
  onClose,
  onUpdate,
}: NodeConfigPanelProps) {
  const [config, setConfig] = useState<Record<string, any>>({});

  useEffect(() => {
    if (selectedNode) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setConfig(selectedNode.data.config || {});
    }
  }, [selectedNode]);

  if (!selectedNode) return null;

  const nodeDef = NODE_REGISTRY[selectedNode.data.type];
  if (!nodeDef) return null;

  const handleSave = () => {
    onUpdate(selectedNode.id, { ...selectedNode.data, config });
    onClose();
  };

  const handleChange = (key: string, value: any) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <Sheet open={!!selectedNode} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-[400px] sm:w-135 overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <nodeDef.icon className="w-5 h-5" />
            {nodeDef.label} Configuration
          </SheetTitle>

          <SheetDescription>{nodeDef.description}</SheetDescription>
        </SheetHeader>

        <div className="grid gap-6 py-6">{/* باقي المحتوى 그대로 */}</div>

        <div className="flex justify-end gap-2 mt-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Configuration</Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
