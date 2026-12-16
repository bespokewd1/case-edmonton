import exercise from "@/assets/clipart/exercise.webp";
import pickleball from "@/assets/clipart/pickleball.webp";
import bowling from "@/assets/clipart/bowling.webp";
import indoorTrack from "@/assets/clipart/indoor-track.webp";
import outdoorWalks from "@/assets/clipart/outdoor-walks.webp";
import outdoorGolf from "@/assets/clipart/outdoor-golf.webp";
import virtualGolf from "@/assets/clipart/virtual-golf.webp";
import barbecue from "@/assets/clipart/barbecue.webp";
import christmas from "@/assets/clipart/christmas.webp";

export type ClipArt = { src: string; label: string; alt: string; width: number; height: number };

/** Public-domain, human-made clip art; sources in src/assets/clipart/SOURCES.md. */
export const clipArt = {
  exercise: { src: exercise, label: "Exercise", alt: "Illustration of a person doing a side stretch", width: 429, height: 560 },
  pickleball: { src: pickleball, label: "Pickleball", alt: "Pictogram of a pickleball player hitting the ball", width: 540, height: 520 },
  indoorTrack: { src: indoorTrack, label: "Indoor Track", alt: "Illustration of a man jogging", width: 193, height: 560 },
  outdoorGolf: { src: outdoorGolf, label: "Outdoor Golf", alt: "Illustration of a golf green with a flag and trees", width: 560, height: 477 },
  virtualGolf: { src: virtualGolf, label: "Virtual Golf", alt: "Illustration of a golfer finishing a swing", width: 527, height: 560 },
  outdoorWalks: { src: outdoorWalks, label: "Outdoor Walks", alt: "Illustration of walkers with backpacks and walking poles", width: 344, height: 560 },
  bowling: { src: bowling, label: "Bowling", alt: "Illustration of bowling pins and a bowling ball", width: 560, height: 509 },
  barbecue: { src: barbecue, label: "Barbecue", alt: "Illustration of a barbecue grill", width: 408, height: 479 },
  christmas: { src: christmas, label: "Christmas", alt: "Illustration of a decorated Christmas tree", width: 508, height: 560 },
} satisfies Record<string, ClipArt>;
