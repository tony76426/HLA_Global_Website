# HLA Global international SEO measurement plan (2026-12-02)

## GSC baseline, 2026-11-02–2026-11-29 (final data)
- English page filter: 12 query/page rows, 0 clicks. Japanese: 18 query/page rows, 0 clicks. These are returned rows, not total distinct searches.
- English homepage: Google selected the Chinese homepage as canonical on the existing index inspection; Japanese homepage indexed with self canonical. The four new primary service URLs were unknown to Google at inspection time. These observations precede the new release and are not a forecast.
- Recheck GSC weekly: query/page, impressions, clicks, CTR, average position, index coverage and selected canonical; separately segment /en/ and /ja/. Track Taiwan and Japan country filters where useful. Compare 28-day windows; treat small counts as noisy. Target English phrases: Taiwan police questioning lawyer, Taiwan criminal lawyer for foreigners, Taiwan deportation lawyer, foreigner arrested in Taiwan, Taiwan immigration detention lawyer. Japanese: 台湾 弁護士 取調べ 立会い, 台湾 強制送還 弁護士, 台湾 日本人 逮捕, 台湾 刑事事件 弁護士, 台湾 入管 収容 弁護士. These are candidate search intents, not validated search volumes.
- Sitemap: https://www.hlaglobal.com.tw/sitemap.xml. Google Search Console property: sc-domain:hlaglobal.com.tw. Use Search Console to submit sitemap and request indexing of the four priority URLs if needed; the inspection API is read-only.

## GA4
Existing consent-gated analytics remains in place. Add fixed site_language (en, ja, zh-Hant-TW) to events and recognize the 12 international pages in view_practice; localized target paths use an allowlist. No free-text, contact details or case records in analytics. No ad personalization enabled. Compare page path and site_language with click_consult, click_line, click_phone and click_email. These are contact-intent signals, not confirmed client leads. Existing intakeMode is local-summary: do not count downloaded summaries as generate_lead. Confirm real consultations separately with aggregate counts, no client data. GA4 custom dimension site_language may need manual registration and DebugView verification after consent. Existing measurement ID and intake configuration unchanged.

## Review
Use actual GSC evidence for later content edits, not keyword stuffing. Attorney review of legal translations and manual mobile/desktop and live GA4 verification remain required. Do not promise rankings, outcomes, availability, language staffing or turnaround.
