Mini-Fleet Monitor — README

Dies ist eine kleine Full-Stack-Anwendung zur Verwaltung von virtuellen Robotern.
Sie bietet Login, geschützte API-Routen, eine Karte (OpenLayers) und Live-Positionsupdates.

Testnutzer

Email: admin@test.com
Passwort: test123

Backend starten
cd backend
docker-compose up --build


Das startet automatisch:

API (Express, Port 3000)

PostgreSQL

Redis

API ist anschließend erreichbar unter:
http://localhost:3000

Frontend starten

Frontend wird lokal ohne Docker gestartet.

cd frontend
npm install
npm start


Frontend läuft dann auf:
http://localhost:3001

Login

Öffne das Frontend im Browser:
http://localhost:3001

Email eingeben: admin@test.com

Passwort: test123

Nach dem Login öffnet sich das Dashboard mit Karte und Roboterliste.
