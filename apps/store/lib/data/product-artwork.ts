import artwork1 from "../../public/artwork_1.webp";
import artwork11 from "../../public/artwork_11.webp";
import artwork6 from "../../public/artwork_6.webp";
import artwork7 from "../../public/artwork_7.webp";
import artwork8 from "../../public/artwork_8.webp";

/** Static imports enable immutable hashed caching in production builds. */
export const productArtwork = {
  artwork1,
  artwork6,
  artwork7,
  artwork8,
  artwork11,
} as const;
