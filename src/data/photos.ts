import exercise from "@/assets/case-exercise.webp.asset.json";
import bowling from "@/assets/case-bowling.webp.asset.json";
import education from "@/assets/case-education.webp.asset.json";
import golf from "@/assets/case-golfing.webp.asset.json";

export type ActivityPhoto = { src: string; alt: string; width: number; height: number };

export const activityPhotos = {
  exercise: { src: exercise.url, alt: "CASE members stretching together in a gym", width: 640, height: 480 },
  bowling: { src: bowling.url, alt: "CASE members bowling at an indoor bowling alley", width: 480, height: 640 },
  education: { src: education.url, alt: "CASE members listening to a speaker during a classroom education session", width: 640, height: 480 },
  golf: { src: golf.url, alt: "CASE members putting together on an outdoor golf green", width: 640, height: 480 },
} satisfies Record<string, ActivityPhoto>;