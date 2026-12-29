# Sotien karttapallo

Animoitu karttapallo, jolla sotien rintamat, miehitykset, johtajat ja joukot liikkuvat päivä kerrallaan.

**Avaa kartta: <https://karskiliini.github.io/sotien-karttapallo/>** (vaatii WebGL 2:n). Kaikki on yhdessä HTML-tiedostossa, joten voit myös ladata [`sotien-karttapallo.html`](sotien-karttapallo.html)-tiedoston ja avata sen omalta koneelta.

## Päivätarkat jaksot

| Jakso | Sisältö |
|---|---|
| 1792–1815 | Vallankumous- ja Napoleonin sodat, Napoleonin sijainti päivittäin (1821 asti) |
| 1937–1945 | Toinen maailmansota Euroopassa, Pohjois-Afrikassa ja Aasiassa: 13 johtajaa, 20 konferenssia, 297 joukko-osastoa ja laivastoa, 40 suurta sotalaivaa, tukialusten iskut |
| 2014–2026 | Ukrainan sota sekä Lähi-idän, Venezuelan ja Kuuban tapahtumat lähdelinkkeineen |

Muina aikoina (500 eaa. alkaen) rajat vaihtuvat karttavuosittain.

## Tarkkuus

Tämä on havainnollistus, ei tutkimusaineisto.

- **Rintamat:** tunnetut tilanteet on piirretty käsin. Niiden välissä kunkin alueen vaihtumispäivä on laskettu rintamalinjan etäisyydestä. Rajat noudattavat nykyisiä aluejakoja.
- **Merkintä `s` / `m`:** `s` tarkoittaa, että päivä ja paikka löytyivät avatusta lähteestä, `m` että tieto on kielimallin muistista eikä sitä ole tarkistettu. **Valtaosa toisen maailmansodan joukkojen reiteistä ja suuri osa johtajien sijainneista on `m`.** Sovelluksessa johtajan `m`-sijainnin kohdalla lukee ”arvio”.
- **Ukraina:** hallinta-alueiden monikulmiot ovat karkeita arvioita. Ne eivät korvaa esimerkiksi ISW:n karttoja.
- **Nykytapahtumat:** pääosin Wikipedian varassa, tilanne 28.12.2026.

Korjaukset lähteineen ovat tervetulleita.

## Rakenne

- `src/app.js` – WebGL-pallo, aikajana, toisto ja käyttöliittymä
- `src/historia.js`, `src/toinen.js`, `src/nyky.js` – omistukset, rintamat, tapahtumat ja konfliktit jaksoittain
- `src/maailma.js` – koko aikajanan konfliktit ja nimet
- `data/` – alueet, reitit, laivat, iskut ja maailmankartat
- `src/tarkista.js` – konsolissa ajettava vertailu 138 tunnettuun tilanteeseen (yksi poikkeama: Avdijivka, jonka alue on karkeampi kuin rintama)
- `tyokalut/` – skriptit, joilla aluejaot ja maasto on tehty

Kokoaminen (Node.js, ei riippuvuuksia):

```bash
node src/kokoa.mjs
```

## Lähteet ja lisenssi

Koodi on lisensoitu GPL-3.0:lla ([LICENSE](LICENSE)).

- Historialliset rajat: [aourednik/historical-basemaps](https://github.com/aourednik/historical-basemaps), GPL-3.0
- NUTS-alueet: © EuroGeographics, Eurostat GISCO. Aineiston kaupallinen käyttö vaatii EuroGeographicsin luvan.
- Muut alueet, vesistöt ja maasto: [Natural Earth](https://www.naturalearthdata.com), vapaa
- Kolmiointi: [earcut](https://github.com/mapbox/earcut), ISC
- Napoleonin reitti: A. Schuermans, *Itinéraire général de Napoléon Iᵉʳ*
- Suuret laivat: [combinedfleet.com](http://www.combinedfleet.com) ja Wikipedia
