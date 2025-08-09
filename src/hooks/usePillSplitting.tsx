import type { PillType } from "../types";

/**
 * Custom hook for handling pill splitting and repositioning logic
 * This hook manages the complex logic of splitting pills into smaller pieces
 * or repositioning them based on mouse click position
 */
export default function usePillSplitting({
  pills,
  setPills,
  mousePos,
  setIsDragging,
}: {
  pills: PillType[];
  setPills: React.Dispatch<React.SetStateAction<PillType[]>>;
  mousePos: { x: number; y: number };
  setIsDragging: (v: boolean) => void;
}) {
  /**
   * Main function that handles pill splitting or repositioning based on mouse position
   * Determines whether to split pills or reposition them based on intersection logic
   */
  const handleSplitOrReposition = () => {
    // Get the current mouse position as reference lines for splitting
    const verticalLine = mousePos.x;
    const horizontalLine = mousePos.y;
    const newPills: PillType[] = [];

    // Process each pill to determine if it should be split or repositioned
    pills.forEach((pill) => {
      // Check if mouse position intersects with pill vertically (within pill width)
      const vIntersect =
        verticalLine > pill.x && verticalLine < pill.x + pill.width;
      // Check if mouse position intersects with pill horizontally (within pill height)
      const hIntersect =
        horizontalLine > pill.y && horizontalLine < pill.y + pill.height;

      // Check if the click is directly inside the pill boundaries
      const clickInPill =
        mousePos.x >= pill.x &&
        mousePos.x <= pill.x + pill.width &&
        mousePos.y >= pill.y &&
        mousePos.y <= pill.y + pill.height;

      // Case 1: Can be split both ways → split into 4 pieces
      // Only split if pill is large enough (40px minimum) and intersects both ways
      if (vIntersect && hIntersect && pill.width >= 40 && pill.height >= 40) {
        // Calculate dimensions for the four resulting pieces
        const leftWidth = verticalLine - pill.x;
        const rightWidth = pill.width - leftWidth;
        const topHeight = horizontalLine - pill.y;
        const bottomHeight = pill.height - topHeight;

        // Create top-left piece (minimum 20px size requirement)
        if (leftWidth >= 20 && topHeight >= 20) {
          newPills.push({
            ...pill,
            id: crypto.randomUUID(),
            width: leftWidth,
            height: topHeight,
            splitRight: true, // Indicates this piece was split on the right
            splitBottom: true, // Indicates this piece was split on the bottom
          });
        }
        // Create top-right piece
        if (rightWidth >= 20 && topHeight >= 20) {
          newPills.push({
            ...pill,
            id: crypto.randomUUID(),
            x: verticalLine, // Position at the split line
            width: rightWidth,
            height: topHeight,
            splitLeft: true, // Indicates this piece was split on the left
            splitBottom: true, // Indicates this piece was split on the bottom
          });
        }
        // Create bottom-left piece
        if (leftWidth >= 20 && bottomHeight >= 20) {
          newPills.push({
            ...pill,
            id: crypto.randomUUID(),
            y: horizontalLine, // Position at the split line
            width: leftWidth,
            height: bottomHeight,
            splitRight: true, // Indicates this piece was split on the right
            splitTop: true, // Indicates this piece was split on the top
          });
        }
        // Create bottom-right piece
        if (rightWidth >= 20 && bottomHeight >= 20) {
          newPills.push({
            ...pill,
            id: crypto.randomUUID(),
            x: verticalLine, // Position at both split lines
            y: horizontalLine,
            width: rightWidth,
            height: bottomHeight,
            splitLeft: true, // Indicates this piece was split on the left
            splitTop: true, // Indicates this piece was split on the top
          });
        }
      }

      // Case 2: Only vertical intersect - split horizontally into 2 pieces
      else if (vIntersect && pill.width >= 40) {
        const leftWidth = verticalLine - pill.x;
        const rightWidth = pill.width - leftWidth;

        // Create left piece
        if (leftWidth >= 20) {
          newPills.push({
            ...pill,
            id: crypto.randomUUID(),
            width: leftWidth,
            splitRight: true, // Indicates this piece was split on the right
          });
        }
        // Create right piece
        if (rightWidth >= 20) {
          newPills.push({
            ...pill,
            id: crypto.randomUUID(),
            x: verticalLine, // Position at the split line
            width: rightWidth,
            splitLeft: true, // Indicates this piece was split on the left
          });
        }
      }

      // Case 3: Only horizontal intersect - split vertically into 2 pieces
      else if (hIntersect && pill.height >= 40) {
        const topHeight = horizontalLine - pill.y;
        const bottomHeight = pill.height - topHeight;

        // Create top piece
        if (topHeight >= 20) {
          newPills.push({
            ...pill,
            id: crypto.randomUUID(),
            height: topHeight,
            splitBottom: true, // Indicates this piece was split on the bottom
          });
        }
        // Create bottom piece
        if (bottomHeight >= 20) {
          newPills.push({
            ...pill,
            id: crypto.randomUUID(),
            y: horizontalLine, // Position at the split line
            height: bottomHeight,
            splitTop: true, // Indicates this piece was split on the top
          });
        }
      }

      // Case 4: No split, reposition pill based on click position
      else if (clickInPill) {
        // Determine if we should align horizontally or vertically based on distance
        if (
          Math.abs(pill.x + pill.width / 2 - verticalLine) <
          Math.abs(pill.y + pill.height / 2 - horizontalLine)
        ) {
          // Horizontal alignment - check if pill is outside the line
          if (pill.x + pill.width < verticalLine) {
            newPills.push(pill); // Keep pill as is if it's to the left
          } else if (pill.x > verticalLine) {
            newPills.push(pill); // Keep pill as is if it's to the right
          } else {
            // Pill intersects with the line, align to nearest edge
            const distToLeft = Math.abs(pill.x + pill.width - verticalLine);
            const distToRight = Math.abs(pill.x - verticalLine);

            if (distToLeft <= distToRight) {
              // Align to the left of the line
              newPills.push({
                ...pill,
                x: verticalLine - pill.width,
              });
            } else {
              // Align to the right of the line
              newPills.push({
                ...pill,
                x: verticalLine,
              });
            }
          }
        } else {
          // Vertical alignment - check if pill is outside the line
          if (pill.y + pill.height < horizontalLine) {
            newPills.push(pill); // Keep pill as is if it's above
          } else if (pill.y > horizontalLine) {
            newPills.push(pill); // Keep pill as is if it's below
          } else {
            // Pill intersects with the line, align to nearest edge
            const distToTop = Math.abs(pill.y + pill.height - horizontalLine);
            const distToBottom = Math.abs(pill.y - horizontalLine);

            if (distToTop <= distToBottom) {
              // Align to the top of the line
              newPills.push({
                ...pill,
                y: horizontalLine - pill.height,
              });
            } else {
              // Align to the bottom of the line
              newPills.push({
                ...pill,
                y: horizontalLine,
              });
            }
          }
        }
      }

      // Case 5: No interaction - keep pill unchanged
      else {
        newPills.push(pill);
      }
    });

    // Update the pills state with the new array
    setPills(newPills);
    // Reset dragging state
    setIsDragging(false);
  };

  return { handleSplitOrReposition };
}
