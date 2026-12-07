# Proba IT: platformă de vloguri

## Despre proiect

Proiectul ăsta l-am făcut pentru proba IT. Voiam o platformă simplă de vloguri, unde îți faci un cont, îți vezi profilul și postezi vloguri care apar apoi în profil și în pagina de căutare.
Nu l-am terminat. Cel mai important lucru care a rămas de făcut este încărcarea și redarea videoclipurilor. Formularul și zona în care ar trebui să apară ele există deja, dar momentan fișierul nu ajunge la server; se salvează doar numele, descrierea și tag-urile vlogului.

## Tehnologii folosite

- **Frontend:** React, Vite, React Router și CSS
- **Backend:** Node.js și Express
- **Bază de date:** MongoDB, prin Mongoose
- **Parole:** `bcryptjs`, ca să nu salvez parolele ca text simplu

## Ce merge deja

### Cont și autentificare

Formularele de înregistrare și de login trimit datele la server cu `fetch`. Când îți faci cont, serverul verifică datele și salvează parola ca hash. La login, compară parola introdusă cu hash-ul din MongoDB.
Datele utilizatorului de care are nevoie interfața le țin în `sessionStorage`. Așa poți naviga între pagini sau reîncărca pagina fără să pierzi sesiunea din tabul curent.

### Profil

Din profil îți poți schimba numele de utilizator. Schimbarea se trimite la server și se salvează în MongoDB. Tot profilul cere de la server și lista cu vlogurile tale.

### Postări și căutare

Când postezi un vlog, formularul trimite numele, descrierea, tag-urile și ID-ul tău, ca serverul să știe al cui e vlogul. Serverul le salvează în MongoDB.

Pagina Search încarcă lista de vloguri și trimite la server textul pe care îl cauți. Poți căuta după nume sau după tag-uri, iar litere mari sau mici nu contează.

## Cum îl pornești local

Ai nevoie de Node.js, npm și o bază de date MongoDB, locală sau în MongoDB Atlas.

Din rădăcina proiectului, creează fișierul de configurare pentru backend.

Windows (PowerShell):

```powershell
Copy-Item backend\.env.example backend\.env
```

macOS / Linux:

```bash
cp backend/.env.example backend/.env
```

În `backend/.env`, pune la `MONGODB_URI` adresa bazei tale de date, în locul valorii din exemplu. Fișierul `.env` nu trebuie publicat și nu se urcă în Git.

Pornește serverul într-un terminal:

```bash
cd backend
npm install
node server.js
```

Dacă a pornit bine, în terminal apare mesajul că serverul rulează pe portul 6969.

Pornește frontendul într-un terminal separat:

```bash
cd frontend
npm install
npm run dev
```

De obicei Vite pornește la `http://localhost:5173`, iar backendul la `http://localhost:6969`.

Dacă vrei să verifici frontendul, rulează din folderul `frontend`:

```bash
npm run lint
npm run build
```

## Rute API

| Metodă | Rută | Ce face |
|---|---|---|
| `POST` | `/api/signup` | Creează un cont |
| `POST` | `/api/login` | Verifică datele de login |
| `PATCH` | `/api/users/:id` | Schimbă numele de utilizator |
| `GET` | `/api/vlogs` | Returnează vlogurile; acceptă `q` pentru căutare și `owner` pentru filtrare |
| `POST` | `/api/vlogs` | Salvează o postare |

## Ce mai am de făcut

- **Videoclipurile:** să se încarce și să se poată reda. Acum fișierul ales în formular nu ajunge la server, se salvează doar numele, descrierea și tag-urile.
- **Like și unlike**, cu numărul de like-uri salvat în baza de date.
- **Un leaderboard** cu vlogurile care au cele mai multe like-uri.
- **Filtrarea după tag-uri.** Căutarea după text merge, dar meniul „Filters” nu aplică încă nimic.
- **Protejarea rutelor de pe server:** să verific autentificarea și dacă ești proprietarul vlogului înainte să modific ceva.
- **Un profil mai complet**, cu mai multe date despre utilizator și cu numărul de subscribers salvat.
- **Editarea și ștergerea propriilor vloguri**, plus un buton de logout.
- **Un footer** cu date de contact și linkuri către rețelele sociale.

## Ce am învățat

Până la proba asta făcusem doar site-uri mai mici și nu construisem niciodată un backend legat de o bază de date. Am legat pentru prima dată formulare React de rute Express și am folosit MongoDB prin Mongoose. Acum înțeleg mult mai bine cum circulă datele între frontend, server și baza de date.
Nu am apucat să fac tot ce mi-am propus. Mi-a fost greu și cu citirea datelor înapoi din baza de date. După ce le salvam, a trebuit să-mi dau seama cum le cer de la backend și cum le afișez corect în profil și în pagina de căutare. Mi-a luat destul de mult să leg toate piesele și să verific că datele ajung unde trebuie.
Mi-am dat seama și că trebuie să-mi organizez mai bine timpul. Am subestimat cât durează partea de backend și nu mi-a mai rămas timp pentru încărcarea video și pentru testarea de la final.
A fost o experiență grea, pentru că multe lucruri erau noi pentru mine, dar mi-a dat un punct bun de plecare ca să învăț mai departe backendul și bazele de date.

