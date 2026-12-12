# Private utility · R-08 / SC-17

Follow [Site SEO rules](../../../../../standards/site/seo-rules.md) and [private checkout policy](../../../../../architecture/site/platform/seo-architecture.md). Both /uk/order-calculator and /ru/order-calculator return a localized heading, unique generic title and description with buildRobotsMeta(config, false). Unsupported languages follow the layout 404. No calculator canonical, alternates, product markup, personalized previews or sitemap entries. Retain site-wide organization information. Add both paths to the private robots exclusions, preserving global deny when indexing is off. Use a real localized nofollow link in the drawer. Catalog return remains crawlable.

No custom analytics, conversion events or query parameters. The global analytics integration remains in place. A URL fragment avoids HTTP request logs but is visible to scripts, history and anyone receiving it. Do not include names, free text, contacts, prices or order identifiers. Review inherited tags for fragment capture before release. Do not claim secrecy for shared lists.

Verify both indexing configurations, localized metadata, robots, sitemap omission and drawer href/rel in [TS-07](../tasks/TS-07.md). Record the policy row before release.
