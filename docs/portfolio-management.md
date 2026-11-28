# Add genuine portfolio projects

The release contains empty gallery files because project images will be provided later. Do not substitute stock images or invented clients as completed studio work.

1. Place optimized images in `frontend/assets/images/portfolio/<service-id>/`. Prefer WebP or AVIF. Supply responsive sizes when useful and keep the chosen thumbnail small enough for mobile.
2. Add a record to the corresponding file in `frontend/assets/data/portfolio/`:

```json
{
  "id": "unique-project-slug",
  "title": "Actual approved project title",
  "service": "graphic-design",
  "subcategory": "Brand Identity",
  "thumbnail": "/assets/images/portfolio/graphic-design/project-thumb.webp",
  "images": [
    {"src": "/assets/images/portfolio/graphic-design/project-full.webp", "alt": "Describe the actual artwork and relevant visual details"}
  ],
  "alt": "Describe the thumbnail",
  "description": "An accurate, approved description of the work.",
  "deliverables": ["Agreed deliverable"],
  "featured": true,
  "type": "Brand identity design"
}
```

`id` must be unique across all categories. `service` must match one of the eight IDs in services.json. `subcategory` should match an existing sub-service so its filter works. Label concept renders as concepts, and completed construction only if verified. Include optional `url` only for a verified public HTTPS project URL.

3. Run `npm run build` and `npm run check`. The build rejects missing images, invalid IDs, incomplete entries and non-local portfolio media.
4. Upload the refreshed contents of `dist`.

The entry will appear automatically in its service gallery, category filter, main portfolio and dedicated `/projects/<id>.html` page. Featured entries appear on the homepage. Multiple images enable previous/next, swipe and keyboard navigation. All project content is rendered as text, and media URLs are restricted to local assets.
