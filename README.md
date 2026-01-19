# Cafeneaua Noastră (React)


Descriere proiect

Acest proiect reprezintă o aplicație web dezvoltată în React, având ca scop realizarea unui website modern pentru o cafenea. Aplicația este structurată pe mai multe pagini și utilizează React Router pentru navigare între acestea, oferind o experiență de utilizare fluidă și intuitivă.

Funcționalitățile principale sunt implementate folosind hook-urile React useState și useEffect, care gestionează starea aplicației, interacțiunile utilizatorului și efectele dinamice (meniul responsive, formularul de contact, galeria de imagini, animații și efecte la scroll). Structura aplicației este modulară, bazată pe componente reutilizabile, ceea ce facilitează întreținerea și extinderea codului.

Interfața este stilizată folosind CSS, iar designul este complet responsive, adaptându-se corect pentru dispozitive mobile, tabletă și desktop. Proiectul respectă bune practici de dezvoltare web și este pregătit pentru rulare locală sau publicare online printr-o versiune de producție.
Proiect React realizat conform cerințelor (React + meniu cu pagini + `useState` + `useEffect` + CSS).

## Rulare locală

```bash
npm install
npm run dev
```

## Build producție

```bash
npm run build
npm run preview
```

## Unde sunt folosite hook-urile

- `useState`:
  - `src/components/Navbar.jsx` (meniu mobil + dropdown + scroll state)
  - `src/pages/Home.jsx` (rotație citate)
  - `src/pages/Menu.jsx` (filtru categorie)
  - `src/pages/Gallery.jsx` (filtru + lightbox)
  - `src/pages/Contact.jsx` (formular controlat + mesaje)

- `useEffect`:
  - `Navbar.jsx` (click în afară, închidere la schimbare pagină, stil la scroll)
  - `Home.jsx` (interval citate, scroll handler, animații)
  - `Menu.jsx` (scroll către secțiune la hash)
  - `Gallery.jsx` (ESC + blocare scroll)
  - `Contact.jsx` (auto-închidere mesaj)
