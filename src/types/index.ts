/**
 * Type definition for a pill object in the pill-splitting application
 * Represents a single pill with position, dimensions, color, and split state
 */
export type PillType = {
  /** Unique identifier for the pill */
  id: string;
  /** X coordinate of the pill's top-left corner */
  x: number;
  /** Y coordinate of the pill's top-left corner */
  y: number;
  /** Width of the pill in pixels */
  width: number;
  /** Height of the pill in pixels */
  height: number;
  /** Background color of the pill (CSS color value) */
  color: string;
  /** Whether the pill was split on the left side (creates flat edge) */
  splitLeft?: boolean;
  /** Whether the pill was split on the right side (creates flat edge) */
  splitRight?: boolean;
  /** Whether the pill was split on the top side (creates flat edge) */
  splitTop?: boolean;
  /** Whether the pill was split on the bottom side (creates flat edge) */
  splitBottom?: boolean;
};
