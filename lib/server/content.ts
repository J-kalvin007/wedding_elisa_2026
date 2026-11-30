import "server-only";
import { asc, eq } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { DEFAULT_EVENT_SETTINGS, DEFAULT_PROGRAM, DEFAULT_PHOTOS } from "@/lib/content/defaults";
import { eventSettingsSchema, type EventSettings } from "@/lib/validation/event";
import { db, schema } from "./db";

/** Cache tags, invalidated by admin mutations with updateTag(). */
export const TAGS = {
  settings: "event-settings",
  program: "program",
  photos: "photos",
  tables: "venue-tables",
} as const;

/** Merges stored settings over defaults so new fields never break old rows. */
export function parseSettings(raw: unknown): EventSettings {
  const merged = { ...DEFAULT_EVENT_SETTINGS, ...(raw && typeof raw === "object" ? raw : {}) };
  const parsed = eventSettingsSchema.safeParse(merged);
  return parsed.success ? parsed.data : DEFAULT_EVENT_SETTINGS;
}

export async function getEventSettings(): Promise<EventSettings> {
  "use cache";
  cacheTag(TAGS.settings);
  cacheLife("max");
  try {
    const row = await db().query.eventSettings.findFirst({ where: eq(schema.eventSettings.id, 1) });
    return parseSettings(row?.data);
  } catch {
    return DEFAULT_EVENT_SETTINGS;
  }
}

export type ProgramItem = {
  id: string;
  day: string;
  time: string | null;
  timePrefix: string | null;
  title: string;
  description: string | null;
  location: string | null;
  note: string | null;
  imagePath: string | null;
  imageAlt: string | null;
};

export async function getProgram(): Promise<ProgramItem[]> {
  "use cache";
  cacheTag(TAGS.program);
  cacheLife("max");
  try {
    const rows = await db()
      .select()
      .from(schema.programItems)
      .where(eq(schema.programItems.published, true))
      .orderBy(asc(schema.programItems.day), asc(schema.programItems.position), asc(schema.programItems.time));
    if (rows.length > 0) {
      return rows.map(({ id, day, time, timePrefix, title, description, location, note, imagePath, imageAlt }) => ({
        id,
        day,
        time,
        timePrefix,
        title,
        description,
        location,
        note,
        imagePath,
        imageAlt,
      }));
    }
  } catch {
    // Repli sur le programme par défaut si la base n'est pas joignable (ex: build)
  }

  return DEFAULT_PROGRAM.map((item, index) => ({
    id: `default-${index}`,
    day: item.day,
    time: item.time,
    timePrefix: item.timePrefix,
    title: item.title,
    description: null,
    location: item.location,
    note: item.note,
    imagePath: null,
    imageAlt: null,
  }));
}

export type Photo = { id: string; src: string; alt: string; width: number; height: number; featured: boolean; credit: string | null };

export async function getPhotos(): Promise<Photo[]> {
  "use cache";
  cacheTag(TAGS.photos);
  cacheLife("max");
  try {
    const rows = await db()
      .select()
      .from(schema.photos)
      .where(eq(schema.photos.published, true))
      .orderBy(asc(schema.photos.position));
    if (rows.length > 0) {
      return rows.map(({ id, src, alt, width, height, featured, credit }) => ({ id, src, alt, width, height, featured, credit }));
    }
  } catch {
    // Repli sur les photos par défaut si la base n'est pas joignable
  }

  return DEFAULT_PHOTOS;
}
