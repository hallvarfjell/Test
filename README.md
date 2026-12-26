# Backyard / Frontyard Ultra – enkel én-fil-app

Denne ZIP-en inneholder en komplett webapp med **så få filer som praktisk mulig**:

- `index.html` → hele appen (HTML + CSS + JavaScript i én fil)
- `supabase_schema.sql` → SQL som må kjøres i Supabase før appen brukes
- `README.md` → denne filen

## Funksjoner som er inkludert

- **4 hovedskjermer**
  1. Registrering
  2. Live-resultater
  3. Admin
  4. Logg
- **Backyard**, **Frontyard** og **Egendefinert** løpsoppsett
- Redigerbar rundelengde, tilgjengelig rundetid og reduksjon per runde
- Starttid som følger **lokal tid**
- Store, responsive deltakerknapper med umiddelbar visuell respons
- Dobbelt-trykkflyt for sletting av feilregistrert runde
- Automatisk DNF når tidsfristen passeres
- Live resultatliste egnet for storskjerm
- Import av deltakere fra **CSV / XLS / XLSX**
- Lagring i **Supabase**
- Logg over tidligere løp med mulighet for innlasting
- Klar for publisering på **GitHub Pages**

---

## Oppsett

### 1) Kjør SQL-schema i Supabase

Åpne **SQL Editor** i Supabase og kjør hele innholdet i `supabase_schema.sql`.

### 2) Last opp til GitHub

Legg filene i et GitHub-repo, for eksempel:

```text
/backyard-frontyard-ultra/
  index.html
  supabase_schema.sql
  README.md
```

### 3) Aktiver GitHub Pages

- Gå til repo → **Settings** → **Pages**
- Source: **Deploy from a branch**
- Branch: `main` (eller ønsket branch)
- Mappe: `/root`

Da vil `index.html` åpnes som app.

---

## Viktige merknader

- Appen bruker den oppgitte **Supabase URL + anon key** direkte i `index.html`.
- SQL-filen oppretter åpne **anon-policies** for enkel MVP-bruk uten innlogging.
- Hvis appen senere skal brukes offentlig, bør policyene strammes inn.

---

## Bruk

### Admin
1. Velg løpsmal (Backyard / Frontyard / Egendefinert)
2. Sett rundelengde, rundetid og eventuell reduksjon per runde
3. Velg starttid eller la feltet stå tomt for start **nå**
4. Legg inn deltakere manuelt eller importer fil
5. Trykk **Start løp**

### Registrering
- Trykk på deltakerknappen når runden er fullført
- Knappen blir grønn og viser rundetid
- Trykk på samme knapp igjen for å få spørsmålet **"Slette oppføring?"**

### Live
- Viser fortløpende plassering, runder, distanse, tider og status
- Viser også stor klokke og nedtelling til neste start

### Logg
- Når løpet stoppes på Adminsiden lagres det i loggen
- Du kan laste inn tidligere løp igjen fra Logg-skjermen

---

## Tips

Hvis noe ikke vises riktig ved første oppstart:
- kontroller at SQL-schemaet er kjørt
- oppdater siden
- sjekk at nettleseren har internettilgang (appen bruker CDN for Supabase-klient og XLSX-parser)


PROMPT FOR Å GENERERE APPEN:
LAPS v1.2: Her er en fil som er generert etter følgende prompt:
Her er en fil som er generert etter følgende prompt:
"Jeg skal lage en app primært for selvregistrering av fullførte runder på en backyard ultra med forhåndsdefinerte rundelengder og starttider, men det skal også være mulig å velge en frondtyard-variant med 3km runder og der tilgjengelig tid per runde er avtagende (for eksempel start med 30minutt og reduser med 1 minutt per runde). Alle verdier skal være redigerbare. Appen skal ha 4 hovedskjermer
	1. Registreringsskjerm. Her skal alle deltakere ha en knapp med BIB-nummer og navn som de kan trykke på når en runde er fullført. Knappen blir da grønn og rundetiden kommer opp bak navnet. Dersom man trykker feil må man trykke en gang til. Da får man spørsmålet "Slette oppføring?" Trykker man på JA da så fjernes registreringen og knappen blir hvit igjen. Dersom man ikke har registrert fullført runde innen tidsfristen blir knappen rød og det står DNF i stedet for tid. Når neste runde begynner flyttes knappene til alle detakerene som har fått røde knapper de andres. Ellers sorteres knappene på BIB-nummer.
	2. Live skjerm: Her skal det være en live resultatliste med alle deltakere i et format som egner seg for storskjerm. Den skal ha kolonner for Plassering - Navn - Antall runder - Løpt distanse - Total tid i løypen - Tid på siste runde - Fart på siste runde (min/km) - Status (I løypa/Fullført runde/DNF). Den skal også ha et felt som viser klokke - tid siden start, og en stor klokke som teller ned til neste start "Tid til start runde XX".
	3. Adminside: Her settes selve løpet opp. Det øverste panelet skal ha felter for rundelengde, tilgjengelig rundetid, hvorvidt tilgjengelig rundetid skal reduseres for hver runde (slik som i et frontyard løp der man starter med 30 minutter tilgjengelig tid på første runde og så reduseres tilgjengelig tid med ett minutt per runde etterpå) og hvor mye tilgjengelig tid skal reduseres men hver gang. Man skal kunne navnsette og lagre slike løp slik at man senere kan velge dem på nytt. Backyard og frontyard kan ligge som predefinert i appen, men man skal også kunne velge "Egendefinert" sette verdier som man vil og lagre under nytt navn på linje med Backyard og Frontyard. Det skal være et felt for starttid. Det skal være navigasjonsknapper der man skal kunne starte løpet (dersom starttid er fylt ut starter løpet på klokkeslettet. Hvis ikke starter det når knappen trykkes. Under dette panelet skal deltakerlisten være. Løpende BIB-nummer. Her kan man importere deltakerliste via xls/csv eller legge inn manuelt. Etter hvert som løpet går noteres rundetiden til hver deltaker. Ny runde gir ny kolonne. Dersom tid ikke er registrert før rundetiden går ut skrives DNF i aktuell celle og status til deltaker går fra aktiv til ferdig.
	4. Logg: Her lagres løpet når stoppknappen på adminsida trykkes. Man skal kunne laste inn løp som ligger lagret i loggen.
	
	Ellers:
	• Appen skal ligge på Github
	• Du skal lage en komplett zip med komplette filer. 
	• Jeg bruker supabase for lagring.
		○ "https://wjmucbavcslivuzofayi.supabase.co",
		○   ANON: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndqbXVjYmF2Y3NsaXZ1em9mYXlpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUxNjQxNDMsImV4cCI6MjA5MDc0MDE0M30.Tr6_K5_DIoW0wafZiOjKhPxjtmlw6k-mqVmSrSrKfus"
	
	• Appen skal respondere umiddelbart på trykk.
	• Klokke skal følge lokal tid"


Følgende iterasjon er gjort etter at fila fra opprinnelig prompt er testet:
"Bruk tidsformatet mm:ss (uten timer) når tiden som vises er mindre enn en time. Når tiden som vises er over en time brukes tidsformatet hh:mm:ss.
Stickymenyen øverst tar for mye plass. Fjern panelet men putt informasjonen i denne  i panel for "Løpsoppsett" på adminsida i stedet.
DNF-funksjonalitet funker ikkje. Dersom knapp på registreringssida ikke er trykka før tida er ute skal knappen bli rød og det skal stå DNF etter navnet.
Alle rundetider må være redigerbare på adminsida.
Panel for Løpsoppsett og Deltakere på adminsida må kunne "kollapses"
Import av deltakere fra fil må fikses. Beskriv format som kan importeres.Vedlagt er den eksisterende index.html"

I denne iterasjonen vil jeg har følgende endringer:
Se vedlagte skjermbilde. Det er ikke plass til boksen for starttidspunkt inne i panelet til løpsoppsettet. Det må det være
Jeg vil at tidtageren for løpet stoppes idet man trykker "Stopp løp" knappen. Jeg vil også at løpet stoppes automatisk når alle deltakere blir dnf. Jeg vil ha en dialogboks med bekreftelse før løpet stoppes. Dersom jeg avkrefter at løpet skal stoppes selv når alle blir dnf, skal tidtageren fortsette til jeg trykker knappen for "Stopp løp"
Jeg vil ikke at Løpsnavnet lagres som løpsmal. Løpsmal defineres ut fra runder, distanse, varighet og modus. Løpsnavnet lagres i loggen.
PWAen må ha anti-skjermlås funksjon.
Jeg vil gjerne ha en eksportfunksjon samt slettefunksjon på loggen.

I en fremtidig iterasjon vil jeg at man skal kunne legge inn løpsmaler for A-B løp, med definerte sjekkpunkter undervegs. Man skal kunne definere et varierende antall sjekkpunkter med ulike navn og splittdistanser. På livesida vil de ulike sjekkpunktene tilsvare runder (Sjekkpunkt 1 tilsvarer å registrere fullført på runde 1). Hvordan kan dette se ut og vil det være en stor iterasjon?
