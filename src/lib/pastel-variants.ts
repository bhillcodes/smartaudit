// Shared pastel background color variants for cards/tiles
// Used across homepage, pricing, templates, and other pages

export const pastelVariants = [
  'bg-[#dbeafe]', // pastel-blue
  'bg-[#d1fae5]', // pastel-mint
  'bg-[#e9d5ff]', // pastel-lavender
  'bg-[#fed7aa]', // pastel-peach
  'bg-[#ccfbf1]', // pastel-teal
  'bg-[#fef3c7]', // pastel-yellow
  'bg-[#fce7f3]', // pastel-pink
  'bg-[#e0e7ff]', // pastel-indigo
];

export const pastelHoverVariants = [
  'hover:bg-[#bfdbfe]', // pastel-blue-200
  'hover:bg-[#a7f3d0]', // pastel-mint-200
  'hover:bg-[#ddd6fe]', // pastel-lavender-200
  'hover:bg-[#fdba74]', // pastel-peach-200
  'hover:bg-[#99f6e4]', // pastel-teal-200
  'hover:bg-[#fde68a]', // pastel-yellow-200
  'hover:bg-[#fbcfe8]', // pastel-pink-200
  'hover:bg-[#c7d2fe]', // pastel-indigo-200
];

/**
 * Get a pastel background color by index (cycles through variants)
 */
export function getPastelVariant(index: number): string {
  return pastelVariants[index % pastelVariants.length];
}

/**
 * Get a pastel hover background color by index (cycles through variants)
 */
export function getPastelHoverVariant(index: number): string {
  return pastelHoverVariants[index % pastelHoverVariants.length];
}

/**
 * Get both base and hover pastel variants for a card
 */
export function getPastelCardVariants(index: number): string {
  return `${getPastelVariant(index)} ${getPastelHoverVariant(index)} transition-colors duration-200`;
}

