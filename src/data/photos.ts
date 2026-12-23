import exercise from "@/assets/case-exercise.webp.asset.json";
import bowling from "@/assets/case-bowling.webp.asset.json";
import education from "@/assets/case-education.webp.asset.json";
import golf from "@/assets/case-golfing.webp.asset.json";
import walking from "@/assets/case-walking.webp.asset.json";
import recreationCentre from "@/assets/case-recreation-centre.webp.asset.json";
import recreationSign from "@/assets/case-recreation-sign.webp.asset.json";

export type ActivityPhoto = { src: string; alt: string; width: number; height: number };

export const activityPhotos = {
  exercise: { src: exercise.url, alt: "CASE members stretching together in a gym", width: 640, height: 480 },
  bowling: { src: bowling.url, alt: "CASE members bowling at an indoor bowling alley", width: 480, height: 640 },
  education: { src: education.url, alt: "CASE members listening to a speaker during a classroom education session", width: 640, height: 480 },
  golf: { src: golf.url, alt: "CASE members putting together on an outdoor golf green", width: 640, height: 480 },
  walking: { src: walking.url, alt: "CASE walking group gathered outdoors beside a pavilion", width: 640, height: 433 },
  recreationCentre: { src: recreationCentre.url, alt: "Exterior of Booster Juice Recreation Centre in Terwillegar", width: 480, height: 640 },
  recreationSign: { src: recreationSign.url, alt: "Booster Juice Recreation Centre sign in Terwillegar showing 2051 Leger Road NW, Edmonton", width: 480, height: 640 },
} satisfies Record<string, ActivityPhoto>;