# 🎬 Netflix Clone — Progetto Settimana 9
 
Clone dell'interfaccia di Netflix realizzato con **React** (class components) e **React Bootstrap**, come progetto settimanale del Master Full-Stack di EPICODE.
 
I film vengono caricati dalle API di **OMDb**, i commenti vengono letti e salvati tramite le API di **Strive School**.
 
---
 
## ✨ Funzionalità
 
- **Header** con logo, menu di navigazione e barra di ricerca
- **Ricerca film**: scrivi un titolo e premi Invio per vedere i risultati (fino a 10)
- **Tre sezioni di saghe** in homepage: Harry Potter, Avengers, Star Wars (6 film ciascuna)
- **Layout responsive**: 2 locandine per riga su tablet, 3 su desktop, 6 su schermi grandi
- **Effetto hover** sulle locandine
- **Spinner** durante il caricamento e **Alert** in caso di errore
- **Modale** al clic su una locandina, con titolo, anno e poster del film
- **Commenti** dentro la modale:
  - lettura dei commenti esistenti (GET)
  - invio di un nuovo commento con voto da 1 a 5 (POST)
  - eliminazione di un commento (DELETE)
- **Footer** con link, icone social e anno aggiornato automaticamente
 
---
 
## 🛠️ Tecnologie
 
- [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- [React Bootstrap](https://react-bootstrap.github.io/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [OMDb API](https://www.omdbapi.com/)
- [Strive School API](https://striveschool-api.herokuapp.com/)
 
---
 
## 🚀 Installazione
 
1. Clona la repository
 
```bash
git clone <url-della-repo>
cd progetto-settimana-9
```
 
2. Installa le dipendenze
 
```bash
npm i
```
 
3. Crea un file `.env` nella cartella principale del progetto con le tue chiavi:
 
```env
VITE_API_TOKEN=il_tuo_token_strive
VITE_OMDB_KEY=la_tua_chiave_omdb
```
 
   > ⚠️ Il file `.env` è nel `.gitignore`: non va mai caricato su GitHub.
 
4. Avvia il progetto
 
```bash
npm run dev
```
 
---
 
## 📁 Struttura
 
```
src/
├── components/
│   ├── fixed_components/
│   │   ├── Header.jsx        # navbar + ricerca
│   │   ├── FilterSection.jsx # titolo "Tv Shows" + dropdown generi
│   │   └── Footer.jsx        # link, social, copyright
│   ├── CardSection.jsx       # fetch OMDb + griglia di locandine
│   ├── SingleMovie.jsx       # singola locandina + modale
│   └── CommentArea.jsx       # GET / POST / DELETE dei commenti
├── config/
│   └── config.js             # URL base e token letti dal .env
├── App.jsx                   # stato della ricerca
└── main.jsx
```
 
---
 
## 🔄 Come funziona la ricerca
 
1. `App` tiene nello stato il testo cercato e passa la funzione `handleSearch` a `Header` come prop.
2. Quando l'utente preme Invio, `Header` chiama `handleSearch` con il testo scritto.
3. Se c'è un testo, `App` mostra una sola `CardSection` con i risultati; altrimenti mostra le tre saghe.
4. `CardSection` usa `componentDidUpdate` per rifare la fetch ogni volta che cambia la ricerca.
 
---
 
## 👤 Autore
 
**Federico** — Studente EPICODE, Master Full-Stack Developer