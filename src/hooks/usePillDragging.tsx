import { useState } from "react";
import type { PillType } from "../types";

/**
 * Custom hook for managing pill state and drag operations
 * Provides state management for the collection of pills and their position updates
 * @param setIsDragging - Function to update the global dragging state
 */
export default function usePillDragging(setIsDragging: (v: boolean) => void) {
  const [pills, setPills] = useState<PillType[]>([]);

  const updatePill = (id: string, x: number, y: number) => {
    setIsDragging(true);
    setPills((prev) =>
      prev.map((pill) => (pill.id === id ? { ...pill, x, y } : pill))
    );
  };

  return { pills, setPills, updatePill };
}
