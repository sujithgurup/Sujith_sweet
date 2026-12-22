# Product & gallery photos

Images are imported directly in source files (`src/data/products.ts`,
`src/data/gallery.ts`, `src/sections/ShopExperience.tsx`), so replacing a
file here updates the live site automatically — no other code changes
needed. All images are the shop's own real photography; there is no stock
or placeholder photography left in the project.

## Product photos in use
masala-milk.webp · veg-samosa.webp · onion-pakoda.webp · badam-milk.webp ·
rose-milk.webp · wheat-halwa.webp · peanut-pakoda.webp · gajera-sweet.webp ·
andhra-murukku.webp · kaara-sev.webp · special-mixture.webp · laddu.webp ·
jangri.webp · mysore-pak.webp · palkova.webp · other-sweets.webp

Every product now has a real photo — no placeholders remain.

## Notes
- `badam-milk.webp` and `rose-milk.webp` were cropped from a single fridge
  photo (yellow cups = badam milk, pink cups = rose milk).
- The Hero section no longer uses a background photo — it was replaced
  with a gradient + kolam-pattern texture, so there's no shop-front.webp
  file needed anymore.

To replace any image: export the new photo as `.webp` (or convert it),
name it exactly as above, and overwrite the file in this folder. Product
cards crop roughly square — crop tight on the food for the best result.
