import { cacheLife } from "next/cache";

/** Saken's Google Business Profile in the Places API; matches the `cid` link in `seo.ts`. */
const PLACE_ID = "ChIJVx5e7rHejSYRTKiXKRsrrVg";

export type GoogleRating = { rating: number; count: number };

/** Shown if the Places API can't be reached. Update it now and then so a failure still looks current. */
const FALLBACK: GoogleRating = { rating: 5, count: 93 };

/**
 * The live Google star rating and review count, fetched on the server (the key never reaches the
 * browser) and cached for a day, so the site makes about one Places call a day: well inside Google's
 * free monthly allowance. On failure it serves the fallback and tries again within the hour.
 */
export async function getGoogleRating(): Promise<GoogleRating> {
  "use cache";

  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) {
    cacheLife("hours");
    return FALLBACK;
  }

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${PLACE_ID}`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount" },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`Places API ${res.status}`);
    const data: { rating?: number; userRatingCount?: number } = await res.json();
    if (typeof data.rating !== "number" || typeof data.userRatingCount !== "number") {
      throw new Error("Places API response missing rating fields");
    }
    cacheLife("days");
    return { rating: data.rating, count: data.userRatingCount };
  } catch (error) {
    console.error("Couldn't load the Google rating, using the fallback:", error);
    cacheLife("hours");
    return FALLBACK;
  }
}
