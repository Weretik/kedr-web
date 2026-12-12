# Next.js readiness

- [x] Route type, rendering and freshness recorded ([Next.js design](../design/nextjs.md#routes-and-rendering)): static prerender, Server Function reads cached for hours with catalog tags.
- [x] The page reads no `searchParams`, `cookies()` or `headers()`; shared state is in the URL fragment.
- [x] Server/client boundary: one client island; client code never imports data-access or the API client.
- [x] Server Functions validate input before calling data-access.
- [x] Personal data never enters server HTML or caches.
- [x] Build check planned: `npx nx run site:build` shows the route as prerendered.
