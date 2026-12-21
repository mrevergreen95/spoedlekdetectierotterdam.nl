import { siteConfig } from '@/config/site.mjs';

const domain = siteConfig.domain;
const companyName = siteConfig.companyName;
const clientId = siteConfig.clientId;
const portalUrls = [siteConfig.portalUrl];

export const company = {
  name: companyName,
  clientId,
  domain,
  phone: '+31 6 1289 2333',
  phoneLink: 'tel:+31612892333',
  whatsapp: 'https://wa.me/31612892333',
  email: siteConfig.publicEmail,
  leadEmail: 'info@webdashagency.nl, info@lekkageexpert.nl',
  telegramChatId: '8585622183, 6452186622',
  reviewUrl: '',
  portalUrl: portalUrls[0],
  portalUrls,
  postalCode: '3036 KM',
  city: 'Rotterdam',
  region: 'Zuid-Holland',
  country: 'NL',
  kvk: '',
  webhook: 'https://webdash-lead-router.little-king-94cc.workers.dev',
  tagline: 'Spoed lekdetectie in Rotterdam',
  price: '395,-',
  priceText: 'Vast tarief van €395,- excl. btw (inclusief 3 uur lekdetectie, vochtmeting, en erkend verzekeringsrapport)',
  openingHours: [
    { day: 'Maandag', hours: '08:00 - 18:00' },
    { day: 'Dinsdag', hours: '08:00 - 18:00' },
    { day: 'Woensdag', hours: '08:00 - 18:00' },
    { day: 'Donderdag', hours: '08:00 - 18:00' },
    { day: 'Vrijdag', hours: '08:00 - 18:00' },
    { day: 'Zaterdag', hours: '09:00 - 13:00' },
    { day: 'Zondag', hours: 'Gesloten' },
  ],
} as const;

export const publicAddress = `${company.postalCode} ${company.city}`;

export type ServiceCategory = { slug: string; name: string; icon: string };

export const serviceCategories: ServiceCategory[] = [
  { slug: 'water-vocht', name: 'Waterlekkages & Vochtproblemen', icon: 'droplet' },
  { slug: 'dak-gevel', name: 'Dak & Gevel Lekkages', icon: 'home' },
  { slug: 'leidingen-gas', name: 'Leidingen, Gas & Installaties', icon: 'wrench' },
  { slug: 'speciaal', name: 'Speciale Diensten & Advies', icon: 'clipboard' },
];

export type Service = {
  slug: string;
  name: string;
  icon: string;
  category: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
};

export const services: Service[] = [
  {
    slug: 'algemene-waterlekkage', name: 'Algemene Waterlekkage', icon: 'droplet', category: 'water-vocht',
    intro: 'Wordt een vochtplek steeds groter of staat er plotseling water op de vloer? Wij zoeken de bron van de waterlekkage met gerichte metingen, zodat duidelijk is waar het probleem zit voordat er iets wordt opengebroken.',
    seoTitle: 'Waterlekkage Opsporen Rotterdam | Spoed Lekdetectie Rotterdam',
    seoDescription: 'Plotseling water op de vloer of een groeiende vochtplek? Wij sporen een waterlekkage in Rotterdam gericht op met een technisch rapport voor uw verzekeraar.',
  },
  {
    slug: 'badkamerlekkage', name: 'Badkamerlekkage', icon: 'droplet', category: 'water-vocht',
    intro: 'Vocht pas na het douchen zichtbaar, of schade bij de benedenburen zonder duidelijke oorzaak? Wij onderzoeken leidingen, aansluitingen en afvoeren in de badkamer en bepalen of het om leidingwater of afvoerwater gaat.',
    seoTitle: 'Badkamerlekkage Laten Opsporen Rotterdam | Spoed Lekdetectie Rotterdam',
    seoDescription: 'Vocht na het douchen of schade bij de benedenburen? Wij lokaliseren een badkamerlekkage in Rotterdam zonder de tegels te slopen, met helder rapport.',
  },
  {
    slug: 'kelders-zwembaden', name: 'Kelders & Zwembaden', icon: 'waves', category: 'water-vocht',
    intro: 'Water in de kelder na zware regenval, of een zwembad dat onverklaarbaar water verliest? Wij onderzoeken waar het water binnenkomt of wegsijpelt en welke route het door de constructie neemt.',
    seoTitle: 'Kelderlekkage en Zwembad Onderzoek Rotterdam | Spoed Lekdetectie',
    seoDescription: 'Terugkerende wateroverlast in de kelder of een lekkend zwembad? Wij onderzoeken de oorzaak in Rotterdam en leveren een technisch rapport met advies.',
  },
  {
    slug: 'spouwmuurlekkage', name: 'Spouwmuurlekkage', icon: 'layers', category: 'water-vocht',
    intro: 'Vochtplekken aan de binnenzijde van de gevel, vooral na regenachtige periodes? Wij onderzoeken de spouw en de gevel met infrarood en vochtmeting, zonder de muur te openen.',
    seoTitle: 'Spouwmuurlekkage Opsporen Rotterdam | Spoed Lekdetectie Rotterdam',
    seoDescription: 'Vochtplekken langs de gevel na regen? Wij sporen een spouwmuurlekkage in Rotterdam op met infrarood en vochtmeting, zonder breekwerk.',
  },
  {
    slug: 'muren-plafonds', name: 'Muren & Plafonds', icon: 'layout', category: 'water-vocht',
    intro: 'Druppelt er water uit het plafond of verschijnt er plotseling een vochtkring op de muur? Wij volgen de route van het water door de constructie, ook wanneer het vanuit een bovenliggende woning komt.',
    seoTitle: 'Lekkage Plafond en Muur Opsporen Rotterdam | Spoed Lekdetectie',
    seoDescription: 'Water uit het plafond of een plotselinge vochtkring? Wij onderzoeken lekkages in muren en plafonds in Rotterdam en bepalen de oorzaak zonder breekwerk.',
  },
  {
    slug: 'daklekkages', name: 'Daklekkages', icon: 'home', category: 'dak-gevel',
    intro: 'Water op zolder of een nat plafond na hevige neerslag of storm? Wij onderzoeken het dak, de aansluitingen en de doorvoeren en volgen de route die het binnendringende water neemt.',
    seoTitle: 'Daklekkage Opsporen Rotterdam | Spoed Lekdetectie Rotterdam',
    seoDescription: 'Lekkage na hevige regen of een nat plafond tijdens storm? Wij sporen een daklekkage in Rotterdam op en documenteren de oorzaak voor uw verzekeraar.',
  },
  {
    slug: 'daken-glaskoepels', name: 'Daken & Glaskoepels', icon: 'sparkles', category: 'dak-gevel',
    intro: 'Vocht onder een glaskoepel of op het plafond onder een plat dak? Wij inspecteren de naden, de aansluitingen en de afdichting van de complete constructie.',
    seoTitle: 'Glaskoepel en Plat DakInspectie Rotterdam | Spoed Lekdetectie',
    seoDescription: 'Vocht onder een glaskoepel of langs een dakraam? Wij inspecteren daken en koepels in Rotterdam en wijzen de lekkage exact aan.',
  },
  {
    slug: 'bitumen-dakinspectie', name: 'Bitumen Dakinspectie', icon: 'layers', category: 'dak-gevel',
    intro: 'Een bitumen dak veroudert: scheuren, blaasjes en open naden laten water binnen. Wij inspecteren de dakbedekking en wijzen de zwakke plekken gericht aan.',
    seoTitle: 'Bitumen Dakinspectie bij Lekkage Rotterdam | Spoed Lekdetectie',
    seoDescription: 'Scheuren of blaasjes in het bitumen dak? Wij inspecteren dakbedekking en naden in Rotterdam en rapporteren waar het water binnendringt.',
  },
  {
    slug: 'pvc-dakinspectie', name: 'PVC Dakinspectie', icon: 'search', category: 'dak-gevel',
    intro: 'PVC-dakbedekking lekt doorgaans op lassen of doorvoeren. Wij controleren het membraan en de aansluitingen, ook op beschadigingen die van bovenaf niet zichtbaar zijn.',
    seoTitle: 'PVC Dakinspectie en Lekkage Rotterdam | Spoed Lekdetectie Rotterdam',
    seoDescription: 'Lekkage op een PVC dak? Wij inspectieren het membraan, de lassen en de doorvoeren in Rotterdam en rapporteren de bevindingen helder.',
  },
  {
    slug: 'balkon-dakgoten', name: 'Balkon & Dakgoten', icon: 'droplet', category: 'dak-gevel',
    intro: 'Vocht aan de gevel of het plafond eronder, vooral na regen? Wij onderzoeken dakgoten, balkonvloeren en de afvoer om te bepalen waar het water de gevel in loopt.',
    seoTitle: 'Lekkende Dakgoot of Balkon Opsporen Rotterdam | Spoed Lekdetectie',
    seoDescription: 'Vocht langs de gevel na regen? Wij onderzoeken dakgoten en balkons in Rotterdam en bepalen de route van het water zonder breekwerk.',
  },
  {
    slug: 'kozijnen-gevel', name: 'Kozijnen & Gevel', icon: 'building', category: 'dak-gevel',
    intro: 'Vocht rond kozijnen of onder de raamrand is vaak pas zichtbaar als de schade al groter is. Wij controleren de aansluitingen en afdichtingen en bepalen waar het water binnenkomt.',
    seoTitle: 'Lekkage bij Kozijnen en Gevel Rotterdam | Spoed Lekdetectie',
    seoDescription: 'Vocht rond ramen of langs de gevel? Wij onderzoeken kozijnaansluitingen en gevelafdichtingen in Rotterdam en wijzen de bron gericht aan.',
  },
  {
    slug: 'muren-voegen', name: 'Muren & Voegen', icon: 'layout', category: 'dak-gevel',
    intro: 'Een vochtplek die terugkeert na elke regenbui wijst vaak op verweerde voegen of scheuren in het metselwerk. Wij bepalen waar het water de muur binnendringt en hoe ver het vocht reikt.',
    seoTitle: 'Vocht door Voegen en Metselwerk Rotterdam | Spoed Lekdetectie',
    seoDescription: 'Terugkerende vochtplekken in de muur na regen? Wij onderzoeken voegen en metselwerk in Rotterdam en rapporteren waar het water binnenkomt.',
  },
  {
    slug: 'schoorsteeninspectie', name: 'Schoorsteeninspectie', icon: 'flame', category: 'dak-gevel',
    intro: 'Vocht op het plafond rond de schoorsteen wijst vaak op de dakaansluiting, de kap of het voegwerk. Wij inspecteren de schoorsteen en de overgang met het dak.',
    seoTitle: 'Schoorsteeninspectie bij Vocht Rotterdam | Spoed Lekdetectie Rotterdam',
    seoDescription: 'Vocht rond de schoorsteen of op het plafond eronder? Wij inspecteren de dakaansluiting en het voegwerk in Rotterdam en rapporteren de oorzaak.',
  },
  {
    slug: 'vensters-deuren', name: 'Vensters & Deuren', icon: 'eye', category: 'dak-gevel',
    intro: 'Tocht, condensatie of vocht langs vensters en deuren kan wijzen op een afdichtingsprobleem of een constructieve oorzaak. Wij bepalen welke van de twee bij u speelt.',
    seoTitle: 'Lekkage bij Vensters en Deuren Rotterdam | Spoed Lekdetectie',
    seoDescription: 'Vocht of tocht langs ramen en deuren? Wij onderzoeken de afdichting en de constructie in Rotterdam en adviseren over de gerichte vervolgstap.',
  },
  {
    slug: 'gaslek-detectie', name: 'Gaslek Detectie', icon: 'alert', category: 'leidingen-gas',
    intro: 'Ruikt u gas? Bel direct 112, verlaat de woning en gebruik geen schakelaars of open vuur. Wanneer de situatie veilig is, kunnen wij met gevoelige meetapparatuur onderzoeken waar het gas ontsnapt.',
    seoTitle: 'Gaslek Detectie in Rotterdam | Spoed Lekdetectie Rotterdam',
    seoDescription: 'Bij een gaslucht belt u direct 112. Daarna onderzoeken wij met gevoelige meetapparatuur waar het gas ontsnapt, in Rotterdam en omgeving.',
  },
  {
    slug: 'waterleidingen', name: 'Waterleidingen', icon: 'droplet', category: 'leidingen-gas',
    intro: 'Plotseling waterverlies, een dalende waterdruk of een onverklaarbaar hoger waterverbruik wijst vaak op een lekkende waterleiding. Wij lokaliseren het verborgen leidingtracé en het lek voor gericht herstel.',
    seoTitle: 'Waterleiding Lekkage Opsporen Rotterdam | Spoed Lekdetectie Rotterdam',
    seoDescription: 'Drukverlies of een hogere waterrekening? Wij sporen een lekkende waterleiding in Rotterdam op met akoestiek en drukmeting, zonder breekwerk.',
  },
  {
    slug: 'verwarming-vloerverwarming', name: 'Verwarming & Vloerverwarming', icon: 'thermometer', category: 'leidingen-gas',
    intro: 'U moet de cv-installatie herhaaldelijk bijvullen, of er verschijnt vocht onder de vloerafwerking? Wij onderzoeken de leidingtrajecten van de verwarming en de vloerverwarming met gerichte metingen.',
    seoTitle: 'CV- en Vloerverwarming Lekkage Rotterdam | Spoed Lekdetectie Rotterdam',
    seoDescription: 'Drukval in de cv of vocht onder de vloer? Wij vinden lekkages in verwarming en vloerverwarming in Rotterdam met gerichte metingen.',
  },
  {
    slug: 'sifons-afvoerleidingen', name: 'Sifons & Afvoerleidingen', icon: 'wrench', category: 'leidingen-gas',
    intro: 'Een nat kastje onder de gootsteen, trage afvoer of water op de vloer van de badkamer: wij onderzoeken sifons en afvoerleidingen en bepalen waar het water weglekt.',
    seoTitle: 'Leakkende Afvoer en Sifon Opsporen Rotterdam | Spoed Lekdetectie',
    seoDescription: 'Water onder de gootsteen of trage afvoer? Wij onderzoeken sifons en afvoerleidingen in Rotterdam en wijzen het probleempunt gericht aan.',
  },
  {
    slug: 'vloerleidingwerk-inspectie', name: 'Vloerleidingwerk Inspectie', icon: 'search', category: 'leidingen-gas',
    intro: 'Leidingen die door de vloer lopen zijn onzichtbaar, maar een lek daarin veroorzaakt vaak schade over een groot vlak. Wij inspecteren het vloerleidingwerk met camera, traceergas en drukmeting.',
    seoTitle: 'Vloerleidingwerk Inspectie Rotterdam | Spoed Lekdetectie Rotterdam',
    seoDescription: 'Verborgen lekkage in het vloerleidingwerk? Wij inspecteren leidingen onder de vloer in Rotterdam met camera en traceergas, zonder slopen.',
  },
  {
    slug: 'ontstopping-service', name: 'Ontstopping Service', icon: 'wrench', category: 'leidingen-gas',
    intro: 'Een verstopte afvoer kan snel tot wateroverlast leiden. Wij verhelpen de verstopping en controleren daarna of de leiding ergens lekt of dat er meer aan de hand is.',
    seoTitle: 'Ontstopping en Afvoer Onderzoek Rotterdam | Spoed Lekdetectie',
    seoDescription: 'Verstopte afvoer met wateroverlast? Wij ontstoppen de leiding in Rotterdam en controleren daarna of er ook sprake is van een lekkage.',
  },
  {
    slug: 'erkend-lekdetectierapport', name: 'Opstellen Erkend Lekdetectierapport', icon: 'clipboard', category: 'speciaal',
    intro: 'Voor de schadeafhandeling met uw verzekeraar of voor een aannemer is een technisch onderbouwd rapport essentieel. Wij documenteren de bevindingen, de meetresultaten en het advies.',
    seoTitle: 'Erkend Lekdetectierapport voor Verzekering | Spoed Lekdetectie Rotterdam',
    seoDescription: 'Technisch rapport met meetresultaten en advies, bruikbaar bij uw verzekeraar en aannemer. Opgesteld na lekkageonderzoek in Rotterdam en omgeving.',
  },
  {
    slug: 'second-opinion-lekkage', name: 'Second Opinion Lekkage', icon: 'eye', category: 'speciaal',
    intro: 'Keert de lekkage terug na een eerdere reparatie, of twijfelt u aan een gestelde diagnose? Wij onderzoeken de situatie onafhankelijk en geven een second opinion met eigen metingen.',
    seoTitle: 'Second Opinion bij Terugkerende Lekkage | Spoed Lekdetectie Rotterdam',
    seoDescription: 'Terugkerende lekkage of twijfel aan een eerdere diagnose? Wij geven in Rotterdam een onafhankelijke second opinion met eigen meetresultaten.',
  },
  {
    slug: 'warmteverlies-tocht-inspectie', name: 'Warmteverlies & Tocht Inspectie (Thermografisch)', icon: 'wind', category: 'speciaal',
    intro: 'Koude plekken op de vloer, tocht langs de gevel of een hoge energierekening: met thermografie maken we zichtbaar waar warmte ontsnapt en waar vocht of koudebruggen een rol spelen.',
    seoTitle: 'Thermografisch Onderzoek Warmteverlies Rotterdam | Spoed Lekdetectie',
    seoDescription: 'Koude plekken of tocht in huis? Thermografisch onderzoek in Rotterdam maakt warmteverlies en vochtpatronen zichtbaar, met advies op maat.',
  },
  {
    slug: 'technisch-hersteladvies', name: 'Technisch Hersteladvies', icon: 'file', category: 'speciaal',
    intro: 'Na lekonderzoek volgt de vraag: wat is de juiste herstelmethode? Wij vertalen de bevindingen naar een technisch advies, zodat de reparatie de oorzaak wegneemt en niet alleen het symptoom.',
    seoTitle: 'Technisch Hersteladvies na Lekkage Rotterdam | Spoed Lekdetectie',
    seoDescription: 'Welke herstelmethode past bij uw lekkage? Wij geven in Rotterdam een technisch hersteladvies op basis van de meetresultaten van het onderzoek.',
  },
];

export const specializations = [
  { slug: 'algemene-waterlekkage', name: 'Algemene Waterlekkage', icon: 'droplet', desc: 'Water op de vloer of een vochtplek die snel groter wordt? Wij zoeken de bron en bereiden een spoedonderzoek voor.' },
  { slug: 'daklekkages', name: 'Daklekkages', icon: 'home', desc: 'Water na hevige regen of storm? Wij volgen de route van het water over het dak en door de constructie.' },
  { slug: 'muren-plafonds', name: 'Muren & Plafonds', icon: 'layout', desc: 'Druppelt water uit het plafond? Wij achterhalen of de bron in de woning of bovenliggende ruimte zit.' },
  { slug: 'waterleidingen', name: 'Waterleidingen', icon: 'wrench', desc: 'Drukval of plotseling waterverlies? Wij lokaliseren het leidingtracé en het lek voor gericht herstel.' },
  { slug: 'verwarming-vloerverwarming', name: 'Verwarming & Vloerverwarming', icon: 'thermometer', desc: 'Herhaald bijvullen van de cv? Wij meten de leidingtrajecten en vinden het lek onder de vloer.' },
  { slug: 'erkend-lekdetectierapport', name: 'Erkend Lekdetectierapport', icon: 'clipboard', desc: 'Technische documentatie met meetresultaten en advies, geschikt voor de schadeafhandeling.' },
];

export type Location = { slug: string; name: string; intro: string; lat: number; lng: number; arrivalTime: string; seoDescription: string };

export const locations: Location[] = [
  {
    slug: 'rotterdam', name: 'Rotterdam', lat: 51.9225, lng: 4.4792, arrivalTime: '± 30 min',
    intro: 'Rotterdam telt uiteenlopende woningtypen: negentiende-eeuwse panden, naoorlogse flats en moderne hoogbouw langs de Maas. Lekdetectiebedrijf Spoed Lekdetectie Rotterdam onderzoekt in elke woningbouw waterlekkages, daklekkages en verborgen leidingproblemen met gerichte metingen en levert een technisch rapport voor lekonderzoek en schadeafhandeling.',
    seoDescription: 'Professionele lekdetectie in Rotterdam: lekkage opsporen in elk woningtype, van oudbouw tot hoogbouw. Technisch rapport voor verzekeraar. Bel voor beschikbaarheid.',
  },
  {
    slug: 'schiedam', name: 'Schiedam', lat: 51.9199, lng: 4.3922, arrivalTime: '± 30 min',
    intro: 'In Schiedam staan veel rijtjeshuizen en portiekwoningen waarin leidingen en afvoeren al decennia in gebruik zijn. Wij zoeken bij lekkage spoed of langdurig vocht de oorspronkelijke tracés op en bepalen of het water via de spouw, een afvoer of de badkamer naar binnen komt. Voorbereiding: maak de vochtplek zichtbaar met foto\u2019s en noteer wanneer u de schade eerst zag.',
    seoDescription: 'Lekdetectie Schiedam: verborgen leidingproblemen en vocht in rijtjeshuizen opgespoord met metingen. Rapport voor verzekeraar. Bel voor actuele beschikbaarheid.',
  },
  {
    slug: 'vlaardingen', name: 'Vlaardingen', lat: 51.9042, lng: 4.3392, arrivalTime: '± 30 min',
    intro: 'Vlaardingen combineert flats en nieuwbouwwijken met oudere wijken. Schade na hevige neerslag op platte daken en lekkages tussen appartementen zijn hier herkenbare situaties. Wij sporen waterlekkage op met infrarood en vochtmeting en leggen de bevindingen vast voor bewoner, verhuurder en verzekeraar.',
    seoDescription: 'Lekkage opsporen in Vlaardingen: van flats tot nieuwbouw. Daklekkage en vocht gericht onderzocht met technisch rapport. Bel tijdens openingstijden.',
  },
  {
    slug: 'spijkenisse', name: 'Spijkenisse', lat: 51.8459, lng: 4.3283, arrivalTime: '30 – 45 min',
    intro: 'Spijkenisse telt veel appartementencomplexen en eengezinswoningen uit de wederopbouw. Bij een lekkage tussen appartementen is onduidelijk of de bron in de eigen woning of die van de bovenburen zit. Ons lekonderzoek brengt de route van het water objectief in kaart, zodat VvE, bewoners en verzekeraar verder kunnen.',
    seoDescription: 'Spoed lekdetectie in Spijkenisse: lekkage tussen appartementen en dakproblemen objectief onderzocht. Rapport bruikbaar voor VvE en verzekeraar.',
  },
  {
    slug: 'capelle-aan-den-ijssel', name: 'Capelle aan den IJssel', lat: 51.9292, lng: 4.5778, arrivalTime: '± 30 min',
    intro: 'Capelle aan den IJssel kent veel woningen uit de jaren zestig en zeventig met platte daken en verouderd leidingwerk. Terugkerende wateroverlast na regen en lekkages bij badkameraansluitingen vragen om gericht onderzoek. Wij brengen de oorzaak in kaart voordat er wordt hersteld.',
    seoDescription: 'Lekdetectie in Capelle aan den IJssel: platte daken en oud leidingwerk onderzocht op lekkage. Duidelijk rapport en advies voor gericht herstel.',
  },
  {
    slug: 'ridderkerk', name: 'Ridderkerk', lat: 51.8725, lng: 4.5906, arrivalTime: '30 – 45 min',
    intro: 'In Ridderkerk staan ruime woningen met kruipruimtes, aanbouwen en grote dakvlakken. Vocht vanuit de kruipruimte of een lekkage bij de dakrand blijft daar vaak lang onopgemerkt. Wij combineren vochtmeting en infrarood om de bron en de verspreiding van het vocht te bepalen.',
    seoDescription: 'Lekkage opsporen in Ridderkerk: kruipruimtes, dakranden en aanbouwen onderzocht met vochtmeting en infrarood. Technisch rapport met advies.',
  },
  {
    slug: 'barendrecht', name: 'Barendrecht', lat: 51.8542, lng: 4.5347, arrivalTime: '± 30 min',
    intro: 'Barendrecht telt veel gezinswoningen met uitbouwen, dakramen en zonnepaneel-doorvoeren. Lekkages ontstaan hier vaak bij die aansluitingen, vooral na hevige regenval. Wij onderzoeken de overgang tussen hoofdgebouw en uitbouw en wijzen het instroompunt exact aan.',
    seoDescription: 'Lekdetectiebedrijf in Barendrecht: lekkages bij uitbouwen en dakdoorvoeren gericht opgespoord. Rapport voor herstel en schadeafhandeling.',
  },
  {
    slug: 'dordrecht', name: 'Dordrecht', lat: 51.7855, lng: 4.6653, arrivalTime: '30 – 45 min',
    intro: 'Dordrecht kent een historische binnenstad met monumentale panden en oudere kelders. Vocht door het rivierklimaat en lekkages in oude constructies vergen een zorgvuldige aanpak zonder onnodig breekwerk. Wij onderzoeken de oorzaak en documenteren die voor verzekeraar en aannemer.',
    seoDescription: 'Lekonderzoek in Dordrecht: monumentale panden, kelders en oude constructies onderzocht zonder breekwerk. Technisch rapport met bevindingen.',
  },
  {
    slug: 'delft', name: 'Delft', lat: 52.0116, lng: 4.3571, arrivalTime: '± 30 min',
    intro: 'In Delft staan grachtenpanden, monumenten en studentenkamers dicht op elkaar. Vocht bij benedenburen of een lekkage achter historisch metselwerk vraagt om onderzoek met de minst ingrijpende technieken. Wij sporen de bron op en leveren rapportage die de bewoners en eigenaren verder helpt.',
    seoDescription: 'Lekdetectie in Delft: lekkage in grachtenpanden en monumenten zorgvuldig opgespoord. Rapport voor verzekeraar, zonder onnodig breekwerk.',
  },
  {
    slug: 'den-haag', name: 'Den Haag', lat: 52.0787, lng: 4.3130, arrivalTime: '30 – 45 min',
    intro: 'Den Haag varieert van herenhuizen tot hoogbouwapartementen. Bij lekkage spoed in meerlaagse woningen is het essentieel om te weten of het water uit de eigen installatie of van boven komt. Wij meten vanuit meerdere ruimtes en bepalen de exacte route van de lekkage.',
    seoDescription: 'Spoed lekdetectie in Den Haag: lekkage in herenhuizen en hoogbouw gericht opgespoord met metingen. Technisch rapport voor de verzekeraar.',
  },
  {
    slug: 'zoetermeer', name: 'Zoetermeer', lat: 52.0607, lng: 4.4940, arrivalTime: '30 – 45 min',
    intro: 'Zoetermeer heeft veel gezinswoningen uit de jaren tachtig en negentig, vaak met vloerverwarming en platte dakdelen. Drukval in de cv-installatie en schade na hevige neerslag zijn hier bekende thema\u2019s. Wij onderzoeken de leidingtrajecten en de dakconstructie met gerichte metingen.',
    seoDescription: 'Lekkage opsporen in Zoetermeer: vloerverwarming en daken onderzocht op lekkage. Duidelijk onderzoek met rapport. Bel voor de beschikbaarheid.',
  },
  {
    slug: 'gouda', name: 'Gouda', lat: 52.0122, lng: 4.7123, arrivalTime: '30 – 45 min',
    intro: 'Gouda combineert een historische kern met nieuwere wijken aan de rand van de stad. Oude daken en moderne badkamers stellen uiteenlopende eisen aan lekonderzoek. Wij kiezen per situatie de juiste methode, van vochtmeting tot traceergas, en rapporteren de bevindingen helder.',
    seoDescription: 'Lekdetectie in Gouda: van historische daken tot moderne badkamers. Lekkage gericht opgespoord met technisch rapport en advies.',
  },
  {
    slug: 'maassluis', name: 'Maassluis', lat: 51.9206, lng: 4.2528, arrivalTime: '± 30 min',
    intro: 'Maassluis ligt open naar het water: wind en regen zetten gevels, dakranden en kozijnaansluitingen zwaar onder druk. Vochtplekken die na een storm verschijnen onderzoeken wij grondig, zodat duidelijk wordt of regen, condens of een lekkage de oorzaak is.',
    seoDescription: 'Lekkage spoed in Maassluis: vocht na storm en regen gericht onderzocht in gevels en daken. Rapport met meetresultaten en advies.',
  },
  {
    slug: 'hoogvliet', name: 'Hoogvliet', lat: 51.8658, lng: 4.3369, arrivalTime: '± 30 min',
    intro: 'Hoogvliet bestaat grotendeels uit wederopbouwwoningen waarin leidingen en afvoeren verborgen achter wanden lopen. Een plotselinge vochtplek is daar vaak het eerste signaal van een langer lopend probleem. Wij lokaliseren het leidingtracé en het lek zonder de woning open te breken.',
    seoDescription: 'Lekdetectie in Hoogvliet: verborgen leidinglekkages in wederopbouwwoningen opgespoord met metingen. Technisch rapport voor vervolgstappen.',
  },
  {
    slug: 'papendrecht', name: 'Papendrecht', lat: 51.8312, lng: 4.6878, arrivalTime: '30 – 45 min',
    intro: 'Papendrecht telt ruime eengezinswoningen, vaak met kelders en kruipruimtes waarin vocht lang onzichtbaar blijft. Terugkerende wateroverlast na zware regenval onderzoeken wij van onderaf: eerst de afwatering en de kruipruimte, daarna de constructie erboven.',
    seoDescription: 'Lekonderzoek in Papendrecht: kelders en kruipruimtes onderzocht op lekkage en wateroverlast. Rapport met bevindingen en advies.',
  },
];

export const benefits = [
  'Gericht onderzoek naar de bron van de lekkage',
  'Niet-destructief: geen onnodig breekwerk',
  'Erkend rapport met foto\u2019s, bruikbaar voor uw verzekeraar',
  'Infrarood, traceergas, ultrasoon en endoscopie',
  'Duidelijk advies en een vast tarief',
  'Telefonisch overleg tijdens openingstijden',
];

export const insuranceNote =
  'In de meeste gevallen wordt het lekdetectierapport vergoed door uw opstalverzekering. Vraag uw verzekeraar naar de voorwaarden voor uw polis.';
