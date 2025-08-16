import { useState } from "react";
import type { PillType } from "../types";

/**
 * Custom hook for managing drawing state and mouse position tracking
 * Provides state management for pill creation through drawing operations
 */
export default function usePillCreator() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isDrawing, setIsDrawing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [start, setStart] = useState({ x: 0, y: 0 });
  const [preview, setPreview] = useState<PillType | null>(null);

  return {
    mousePos,
    setMousePos,
    isDrawing,
    setIsDrawing,
    isDragging,
    setIsDragging,
    start,
    setStart,
    preview,
    setPreview,
  };
}
