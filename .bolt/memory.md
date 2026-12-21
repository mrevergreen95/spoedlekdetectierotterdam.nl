# Project Memory — Spoed Lekdetectie Rotterdam

## Merkidentiteit
- Bedrijfsnaam: **Spoed Lekdetectie Rotterdam**
- Productiedomein: **https://www.spoedlekdetectierotterdam.nl**
- Client ID: **spoedlekdetectierotterdam**
- Publiek e-mailadres (alleen zichtbaar contactlabel voor de berichtenpopup): info@spoedlekdetectierotterdam.nl
- `leadEmail: ''` (e-mailnotificaties uitgeschakeld; leadverwerking verloopt via de centrale dashboardbestemming)

## Vaste blueprintregels (hoogste prioriteit, wijzigen niet zonder expliciete opdracht)
- **Beschermde bestanden, nooit wijzigen**: `src/components/LeadForm.astro`, `src/lib/lead.ts`, `src/lib/photo.ts`, `src/lib/contact-storage.ts`, `src/components/ContactMessageModal.astro`, `src/components/WhatsAppModal.astro`, `src/components/MobileCallBar.astro`, `src/components/ChatWidget.astro`.
- **Beschermde afbeeldingen**: de volledige map `public/triage/` (huis-isometrisch, huis-doorsnede, badkamer, cv-ketel, dak, kelder, keuken, plafond — 8 WebP-bestanden).
- **Interactieve woningconfigurator** (LeadForm in Hero en ServicePageLayout) is het primaire conversieonderdeel: 10 hotspots (dak, cv-ketel, slaapkamer, muur, badkamer, plafond, woonkamer, keuken, vloer, kruipruimte), originele SVG-geometrie, coördinaten, `houseHotspots`/`houseZones`, flow Probleem → Pand → Urgentie → Contact, `preselectMap` met `preselect={service.slug}` op dienstenpagina's. Wrapper in Hero heeft `id="woningcheck"`.
- De oorspronkelijke conversiearchitectuur en woningconfigurator zijn vaste onderdelen van deze website.

## Publieke bedrijfslocatie
- De openbare bedrijfslocatie bestaat **uitsluitend uit postcode en plaatsnaam**: **3036 KM Rotterdam** (centraal opgebouwd via `publicAddress` in `src/lib/data.ts`).
- Geen straatnaam, geen geo-coördinaten van het bedrijf, geen `__hq__`-marker in de productie-output.
- De werkgebiedkaart toont alleen de 15 algemene plaatsmarkers; structured data gebruikt `postalCode` + `addressLocality` + `addressCountry`.

## Kleurconfiguratie (antraciet-rood)
- brand.primary #222B38, primary-dark #171F2B, dark #101722, deep #151D29, tint #F0F3F6
- Accent (primaire CTA-rood) #C5222D, hover #A31823, bright coral #FF9186, lichte roodtint #FFF0EE
- Body #17212D, secundair #526170. WhatsApp-, validatie- en succeskleuren ongewijzigd.
- Logo/favicon: donker antraciet vlak met rode waterdruppel en wit technisch accent.

## Commerciële positionering
- Spoedgericht: plotselinge lekkages, actief druppelend water, snel groeiende vochtplekken, water uit het plafond, lekkage na hevige regen, drukverlies.
- Beschikbaarheid altijd voorzichtig formuleren: "bel tijdens openingstijden voor de actuele beschikbaarheid; een afspraak is definitief na bevestiging". Geen verzonnene responstijden.
- Lekdetectie onderzoekt de oorzaak; eventueel (nood)herstel wordt apart afgestemd.
- Brede dienstverlening blijft bestaan: 24 dienstenpagina's in 4 categorieën, 15 locatiepagina's, blogarchitectuur.
- Homepage = spoedpositionering; locatiepagina Rotterdam = brede professionele lekdetectie.

## Technische configuratie
- Centrale configuratie: `src/config/site.mjs` (domain, clientId, companyName, publicEmail, portalUrl(s)).
- Centrale dashboardbestemming: `https://lekdetectie.leadswebdashagency.nl/api/leads` (Worker + Telegram ongewijzigd).
- E-mailnotificaties uitgeschakeld (`email_notifications_enabled: false`, `ontvanger_email: ''`).
- Berichtenpopup via `data-contact-message` op contactelementen.
- Dynamische SEO-architectuur: self-referencing canonicals, per pagina unieke title/description (diensten via `seoTitle`/`seoDescription` in `src/lib/data.ts`, locaties via `seoDescription`), sitemap met 47 URL's, robots.txt met productiedomein.
