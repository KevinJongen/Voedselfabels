# Ontmasker de Voedselfabel

Een bronnenlab in vier stappen: kies een uitspraak, verzamel twee bronnen, check ze, en download een poster met je conclusie. De app geeft vooraf geen verdict, doet geen AI-zoekopdracht en slaat geen leerlingwerk online op. Startlinks staan in `services/researchData.ts`. Ze zijn hulpmiddelen om een uitspraak te onderzoeken, geen medisch advies. De optionele oefenvragen gaan over brongebruik, niet over persoonlijke gezondheid.

## Starten

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Netlify publiceert de gebundelde website uit `dist`. Alle vormgeving en illustraties worden met de website meegeleverd; geen styling-CDN nodig.

## Waarop is de opknapbeurt getest?

1. **Lesroute:** in de oude versie kregen leerlingen een gesimuleerde zoekactie, het antwoord vooraf en een automatisch betrouwbaarheidsoordeel. Het nieuwe pad gebruikt neutrale onderzoeksvragen, bruikbare startlinks en een eigen oordeel met twijfeloptie. Chromium: inhoud en stapnavigatie, check op ongeldige en dubbel ingevoerde links, twee bronnen vereist, drie vinkjes leveren niet automatisch een oordeel op, oefenvragen met feedback.
2. **Interactie:** na de eerste routecontrole is de focusoverdracht naar de volgende stap vast gemaakt. Teruggaan vanaf de poster opent meteen de conclusie en bewaart de bewerkte poster. Opnieuw beginnen vraagt een bevestiging.
3. **Mobiel en afwerking:** controle op 320 en 390 px en 1440 px, compacte stapbalk, ook op mobiel een illustratiedetail, bronlinks herkenbaar voor schermlezers en extra waarschuwing bij bronwissels. Het volledige pad doorlopen en een werkelijke, leesbare PNG-download gecontroleerd.
