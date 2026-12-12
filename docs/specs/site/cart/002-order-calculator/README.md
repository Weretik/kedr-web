# 002 — Order calculator / Калькулятор замовлення

- **Application type:** Next.js public site
- **Application:** `apps/site` with the cart domain libraries `libs/site/cart/*`
- **Project architecture:** [Site architecture](../../../../architecture/site/README.md), [site modules](../../../../architecture/site/structure/modules.md), [rendering and caching](../../../../architecture/site/platform/rendering-and-caching.md), [SEO architecture](../../../../architecture/site/platform/seo-architecture.md); standards: [site code rules](../../../../standards/site/site-code-organization.md), [code organization](../../../../standards/shared/code-organization.md), [idempotency](../../../../standards/shared/idempotency-rules.md), [site SEO rules](../../../../standards/site/seo-rules.md)
- **Domain:** cart (a second way to build a quick order)
- **Status:** implemented (stage 2, PR into the stage 1 branch); concept approved by the owner 2026-12-12
- **Owner:** Weretik
- **Created:** 2026-12-12
- **Updated:** 2026-12-12

A customer (a small shop, installer or builder) who arrives with a list such as "20 handles of this code, 20 cylinders, 40 hinges" opens `/{locale}/order-calculator`, adds products by code or name, or pastes the whole list at once, sees retail prices, line sums and the total in UAH, keeps the calculation after a reload, shares it as a link, prints it or saves it as PDF, and sends it to a manager as a quick order. The page is anonymous and uses only the current KedrStore contract. Sign-in, customer prices, payment, delivery cost, stock reservation, Admin and Mobile are out of scope.

## Status

- Specification: approved (owner defaults kept for the four open decisions)
- Design concept: approved — [visual design](design/visual.md), [screens](design/concept/README.md), [interactive mockup](design/concept.html)
- Implementation: done — [feature card](../../../../features/site/order-calculator.md)
- Verification: focused tests, lint, types, structure and boundaries pass — [evidence](verification/implementation.md), [audit](code-audit/audit.md); E2E in CI, no browser check
- Blockers: none for stage 2; backend gaps are recorded as follow-ups [BF-001…BF-005](contracts/api-contract.md#backend-follow-ups) with a workaround inside the current contract

## Requirements

- [Scope and outcome](requirements/overview.md)
- [Business rules and scenarios](requirements/behavior.md)

## Technical context

- [Frontend design](design/frontend.md) — architecture baseline, file-role map, state, data, tests
- [Next.js design](design/nextjs.md) — route, rendering, server/client boundary
- [SEO design](design/seo.md) — URL and index policy, metadata, sitemap
- [Visual design](design/visual.md) — the new design concept, decisions and rejected alternatives
- [Data model](data-model.md) — calculation, line, paste result, share link and storage formats
- [API contract](contracts/api-contract.md) — operations used, workarounds, backend follow-ups

## Planning and delivery

- [Traceability](traceability.md)
- [Task graph](tasks/README.md)
- [Specification readiness](checklist/spec-readiness.md)
- [Next.js readiness](checklist/nextjs-readiness.md)
- [SEO readiness](checklist/seo-readiness.md)
- [Delivery readiness](checklist/delivery-readiness.md)

## Change history

- 2026-12-12 — created: specification and design concept for the owner's review (stage 1, pull request 1). No feature code.
