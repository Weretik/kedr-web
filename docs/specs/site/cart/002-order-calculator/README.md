# Order calculator · Site / cart 002

**Stage 2 · implemented on branch · review pending.** [Review all screens](design/visual.md) · [Behavior](requirements/behavior.md) · [Traceability](traceability.md)

A shop or installer can price a parts list in one sitting and request a call from Class Kedr. Open the calculator from the cart drawer, paste or search, check the retail total, then share, print or send only these lines. The saved cart remains independent. No authentication, negotiated rates, payment, freight calculation, reservation, Admin, Mobile or backend changes.

| Review area                   | Decision record                                                        |
| ----------------------------- | ---------------------------------------------------------------------- |
| Boundaries and file ownership | [Frontend](design/frontend.md)                                         |
| Reads, mutation and runtime   | [Next.js and contracts](design/nextjs.md)                              |
| Discovery and privacy         | [SEO](design/seo.md)                                                   |
| Delivery                      | [Work sequence](tasks/README.md) · [Readiness](checklist/readiness.md) |

Baseline [catalog](../../../../features/site/catalog.md) and [quick checkout](../../../../features/site/cart.md) at web revision `de28fce3`. Concept approved on 2026-12-12. See the [feature card](../../../../features/site/order-calculator.md), [audit](code-audit/audit.md) and [SEO verification](verification/seo-verification.md).
