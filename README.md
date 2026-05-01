# Recepteskönyv beadandó projekt

Egyszerű full-stack recepteskönyv alkalmazás:

- **Backend:** Python + FastAPI
- **Adatbázis:** MongoDB
- **Frontend:** Angular
- **Konténerizálás:** Docker Compose

A program 10 előre megadott receptet kezel. A felhasználó:

- listában böngészheti a recepteket,
- kattintásra lenyithatja a kiválasztott receptet,
- kereshet hozzávaló alapján,
- láthatja a hozzávalók mennyiségét,
- kedvencnek jelölhet recepteket,
- törölhet receptet a kedvencek közül.


## Projekt struktúra

```text
recipe-book-app/
├── backend/
│   ├── app/
│   │   ├── database.py
│   │   ├── main.py
│   │   └── seed_data.py
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   └── app/
│   ├── Dockerfile
│   ├── angular.json
│   └── package.json
├── docker-compose.yml
└── README.md
```

## Indítás Dockerrel

A projekt gyökérmappájában futtasd:

```bash
docker compose up --build
```

Ez elindítja:

- MongoDB: `localhost:27017`
- Backend API: `http://localhost:8000`
- Frontend: `http://localhost:4200`

## API végpontok

| Method | URL | Leírás |
|---|---|---|
| GET | `/api/recipes` | Összes recept lekérése |
| GET | `/api/recipes?ingredient=paradicsom` | Keresés hozzávaló alapján |
| GET | `/api/recipes/{id}` | Egy recept lekérése |
| GET | `/api/favorites` | Kedvenc receptek lekérése |
| POST | `/api/favorites` | Kedvenc mentése |
| DELETE | `/api/favorites/{id}` | Kedvenc törlése |

