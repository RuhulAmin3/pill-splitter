import { useRef } from "react";
import { useMouseDrag } from "../hooks";
import type { PillType } from "../types";

type Props = {
  pill: PillType;
  onDrag: (id: string, x: number, y: number) => void;
};

/**
 * Individual pill component that renders a single pill with drag functionality
 * Handles visual representation including dynamic border radius based on split state
 */
const Pill = ({ pill, onDrag }: Props) => {
  const pillRef = useRef<HTMLDivElement>(null);
  const { getBorderRadius, handleMouseDown } = useMouseDrag({ pill, onDrag });
  const radii = getBorderRadius();

  return (
    <div
      ref={pillRef}
      onMouseDown={handleMouseDown}
      className="absolute border border-black"
      style={{
        top: pill.y,
        left: pill.x,
        width: pill.width,
        height: pill.height,
        backgroundColor: pill.color,
        borderRadius: "20px",
        cursor: "move",

        // Apply dynamic border radius based on split state
        // Split pills have flat edges where they were cut
        borderTopLeftRadius: radii.borderTopLeft,
        borderTopRightRadius: radii.borderTopRight,
        borderBottomLeftRadius: radii.borderBottomLeft,
        borderBottomRightRadius: radii.borderBottomRight,
        boxSizing: "border-box",
      }}
    />
  );
};

export default Pill;
