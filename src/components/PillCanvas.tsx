import { useRef } from "react";
import Pill from "./Pill";

import {
  useDrawing,
  usePillDragging,
  usePillSplitting,
} from "../hooks";
import type { PillType } from "../types";
import { getRandomColor } from "../utils";

const PillCanvas = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const {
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
  } = useDrawing();

  const { pills, setPills, updatePill } = usePillDragging(setIsDragging);

  const { handleSplitOrReposition } = usePillSplitting({
    pills,
    setPills,
    mousePos,
    setIsDragging,
  });

  const handleMouseMove = (e: React.MouseEvent) => {
    const x = e.clientX;
    const y = e.clientY;
    setMousePos({ x, y });

    if (isDrawing) {
      setIsDragging(true);
      const width = Math.abs(x - start.x);
      const height = Math.abs(y - start.y);
      setPreview({
        id: "preview",
        x: Math.min(x, start.x),
        y: Math.min(y, start.y),
        width,
        height,
        color: "transparent",
        splitLeft: false,
        splitRight: false,
        splitTop: false,
        splitBottom: false,
      });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target !== containerRef.current) return;
    setIsDrawing(true);
    setIsDragging(false);
    setStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    if (isDrawing && preview && preview.width >= 40 && preview.height >= 40) {
      const newPill: PillType = {
        ...preview,
        id: crypto.randomUUID(),
        color: getRandomColor(),
        splitLeft: false,
        splitRight: false,
        splitTop: false,
        splitBottom: false,
      };
      setPills((prev) => [...prev, newPill]);
    }
    setIsDrawing(false);
    setPreview(null);
  };

  const handleClick = () => {
    if (isDragging) {
      setIsDragging(false);
      return;
    }
    handleSplitOrReposition();
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full cursor-crosshair"
      onMouseMove={handleMouseMove}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onClick={handleClick}
    >
      {/* Vertical Guide Line */}
      <div
        className="absolute top-0 bottom-0 w-px bg-black pointer-events-none"
        style={{ left: `${mousePos.x}px` }}
      />
      {/* Horizontal Guide Line */}
      <div
        className="absolute left-0 right-0 h-px bg-black pointer-events-none"
        style={{ top: `${mousePos.y}px` }}
      />
      {/* Plus Icon */}
      <div
        className="absolute pointer-events-none text-black text-xs font-bold"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          transform: "translate(-50%, -50%)",
        }}
      >
        +
      </div>

      {/* Drawing Preview */}
      {preview && (
        <div
          className="absolute border-2 border-dashed border-gray-500 pointer-events-none"
          style={{
            left: preview.x,
            top: preview.y,
            width: preview.width,
            height: preview.height,
            borderRadius: "20px",
          }}
        />
      )}

      {/* Pills */}
      {pills.map((pill) => (
        <Pill key={pill.id} pill={pill} onDrag={updatePill} />
      ))}
    </div>
  );
};

export default PillCanvas;
