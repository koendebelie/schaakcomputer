# Schaakcomputer

Een schaakcomputer in de browser, volledig zelf geprogrammeerd in JavaScript, zonder schaakbibliotheek.

## Spelen

Speel online: https://koendebelie.github.io/schaakcomputer/

Of open `index.html` in je browser. Klik op een stuk en daarna op het veld waar het naartoe moet.

- Niveaus: Makkelijk, Normaal, Moeilijk
- Spelen met wit of zwart
- Zet terugnemen, bord draaien, zettenlijst in Nederlandse notatie

## Hoe het werkt

- **Regels**: alle stukken, rokade, en passant, promotie, schaak, schaakmat, pat en remise (50 zetten, 3x dezelfde stelling, te weinig materiaal).
- **Bord**: 10x12-voorstelling ("mailbox").
- **Brein**: alpha-beta zoeken met iterative deepening, quiescence search (slagen doorrekenen) en stuk-veldtabellen. Het brein draait in een Web Worker, zodat het bord niet bevriest.

## Testen

Met Node.js:

```
node perft.js      # telt alle zetten in officiele testposities
node brein_test.js # mat in 1, mat in 2, vrije stukken slaan
```
