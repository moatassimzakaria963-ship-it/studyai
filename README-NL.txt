STUDYAI — STARTGIDS

WAT ZIT ER IN?
- Een moderne schoolwebsite
- Chat-interface met gespreksgeschiedenis tijdens de sessie
- Snelle knoppen voor uitleg, samenvattingen en oefentoetsen
- Server die veilig verbinding maakt met de OpenAI Responses API

BELANGRIJK
De websitebestanden zijn klaar, maar echte AI-antwoorden vereisen een OpenAI API-sleutel.
Een API-sleutel is niet hetzelfde als een ChatGPT-abonnement. API-gebruik kan apart geld kosten.
De sleutel staat alleen op de server in .env. Zet hem NOOIT in public/index.html en stuur hem niet naar iemand.

STARTEN OP JE COMPUTER
1. Installeer Node.js (LTS): https://nodejs.org/
2. Pak de ZIP uit.
3. Open de map studyai in een terminal.
4. Voer uit: npm install
5. Kopieer .env.example naar een nieuw bestand met de naam .env
6. Zet je API-sleutel achter OPENAI_API_KEY= in .env
7. Voer uit: npm start
8. Open http://localhost:3000

MODEL
Standaard staat OPENAI_MODEL op gpt-6.3-astra. Als dit model niet beschikbaar is voor jouw API-account, wijzig dan OPENAI_MODEL in .env naar een model dat jouw account mag gebruiken.

ONLINE ZETTEN
Om de site voor iedereen online te zetten, moet je de server hosten bij een Node.js-host. Stel daar OPENAI_API_KEY als geheime environment variable in. Upload nooit je .env-bestand naar een publieke repository.

VEILIGHEID / KOSTEN
- Stel een API-uitgavenlimiet in je API-account in.
- Deel je API-sleutel nooit.
- Voeg voor een openbare lancering gebruikerslimieten, misbruikbeveiliging en privacy-informatie toe.
- Vraag geen gevoelige persoonsgegevens van leerlingen.
