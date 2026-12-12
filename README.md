# Schaakcomputer

Een schaakspel in de browser, volledig zelf geprogrammeerd in JavaScript, zonder schaakbibliotheek.

**Speel online: https://koendebelie.github.io/schaakcomputer/**

## Wat kan je doen?

- **8 talen**: Nederlands, English, Français, Deutsch, Español, Italiano, Português, Türkçe
- **Leren**: 8 lessen (pion, toren, loper, paard, dame, koning, rokade, schaakmat) en een oefenpartij met uitleg na elke zet
- **Tegen de computer**: makkelijk (level 50), normaal (level 200) of moeilijk (level 400), met wit of zwart, zet terugnemen, bord draaien
- **Multiplayer**: wachtrij met naam, level en taal; uitdagen, accepteren of weigeren; aftellen van 5 naar 0; chat tussen de 2 spelers; stoppen
- **Level 1 tot 500**: je level stijgt door lessen af te ronden en partijen te winnen

## Hoe het werkt

- `engine.js`: regels (rokade, en passant, promotie, schaak, mat, pat, remise) en het brein (alpha-beta zoeken, iterative deepening, quiescence search, stuk-veldtabellen)
- `worker.js`: laat het brein rekenen zonder dat het bord bevriest
- `talen.js`: alle teksten per taal
- Multiplayer gebruikt een gratis openbare MQTT-testserver (`mqtt.min.js`, MIT-licentie). Andere spelers zien alleen je voornaam en de eerste letter van je achternaam. Deel geen privégegevens in de chat.

## Testen

Met Node.js:

```
node perft.js      # telt alle zetten in officiele testposities
node brein_test.js # mat in 1, mat in 2, vrije stukken slaan
```
