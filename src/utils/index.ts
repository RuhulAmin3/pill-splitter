/**
 * Generates a random semi-transparent color for pills
 * Creates an RGBA color with random RGB values and 60% opacity
 * @returns CSS rgba color string
 */
export const generateRandomColor = () => {
  // Generate random RGB values (0-255)
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  // Return RGBA color with 60% opacity (0.6 alpha)
  return `rgba(${r}, ${g}, ${b}, 0.6)`;
};
