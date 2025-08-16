import { useRef } from "react";
import PillComponent from "./PillComponent";

import { usePillCreator, usePillManager, usePillInteraction } from "../hooks";
import type { PillType } from "../types";
import { generateRandomColor } from "../utils";

const PillEditor = () => {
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
  } = usePillCreator();

  const { pills, setPills, movePill } = usePillManager(setIsDragging);

  const { performPillInteraction } = usePillInteraction({
    pills,
    setPills,
    mousePos,
    setIsDragging,
  });

  const handleCanvasMouseMove = (e: React.MouseEvent) => {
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

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (e.target !== containerRef.current) return;
    setIsDrawing(true);
    setIsDragging(false);
    setStart({ x: e.clientX, y: e.clientY });
  };

  const handleCanvasMouseUp = () => {
    if (isDrawing && preview && preview.width >= 40 && preview.height >= 40) {
      const newPill: PillType = {
        ...preview,
        id: crypto.randomUUID(),
        color: generateRandomColor(),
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

  const handleCanvasClick = () => {
    if (isDragging) {
      setIsDragging(false);
      return;
    }
    performPillInteraction();
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full cursor-crosshair"
      onMouseMove={handleCanvasMouseMove}
      onMouseDown={handleCanvasMouseDown}
      onMouseUp={handleCanvasMouseUp}
      onClick={handleCanvasClick}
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
        <PillComponent key={pill.id} pill={pill} onDrag={movePill} />
      ))}
    </div>
  );
};

export default PillEditor;