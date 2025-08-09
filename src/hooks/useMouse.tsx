/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef, useState } from "react";
import type { PillType } from "../types";

type Props = {
  pill: PillType;
  onDrag: (id: string, x: number, y: number) => void;
};

/**
 * Custom hook for handling mouse drag interactions on individual pills
 * Manages drag state, mouse event listeners, and dynamic border radius calculations
 */
const useMouseDrag = ({ pill, onDrag }: Props) => {
  // Whether this specific pill is currently being dragged
  const [isDragging, setIsDragging] = useState(false);
  // Offset from mouse position to pill position when drag starts
  const offset = useRef({ x: 0, y: 0 });

  /**
   * Handles mouse down events to initiate drag operations
   * Calculates the offset between mouse and pill position
   */
  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent event bubbling to parent elements
    setIsDragging(true);
    // Calculate offset from mouse position to pill's top-left corner
    offset.current = {
      x: e.clientX - pill.x,
      y: e.clientY - pill.y,
    };
  };

  /**
   * Handles mouse movement during drag operations
   * Updates pill position based on mouse movement and stored offset
   */
  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    // Calculate new position by subtracting the offset from current mouse position
    const x = e.clientX - offset.current.x;
    const y = e.clientY - offset.current.y;
    onDrag(pill.id, x, y);
  };

  /**
   * Handles mouse up events to end drag operations
   */
  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Set up and clean up global mouse event listeners for drag operations
  useEffect(() => {
    if (isDragging) {
      // Add global listeners when dragging starts
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    } else {
      // Remove global listeners when dragging stops
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    }

    // Cleanup function to ensure listeners are removed on unmount
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  /**
   * Computes border radius values based on pill's split state
   * Split pills have flat edges (0 radius) where they were cut
   * @returns Object with border radius values for each corner
   */
  const getBorderRadius = () => {
    const r = 20;
    return {
      borderTopLeft: !pill.splitTop && !pill.splitLeft ? r : 0,
      borderTopRight: !pill.splitTop && !pill.splitRight ? r : 0,
      borderBottomLeft: !pill.splitBottom && !pill.splitLeft ? r : 0,
      borderBottomRight: !pill.splitBottom && !pill.splitRight ? r : 0,
    };
  };

  return {
    isDragging,
    getBorderRadius,
    handleMouseDown,
  };
};

export default useMouseDrag;
