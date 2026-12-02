# ⚡ App Electricista — Agenda de visitas técnicas

Adaptación de la aplicación de referencia del bootcamp al dominio **Electricista**. La pantalla
principal ya no muestra una biblioteca: muestra la agenda de visitas técnicas, con cliente,
dirección, fecha, servicio, técnico, presupuesto y materiales.

## Qué incluye

- Frontend React que consume `/api/visitas`.
- API FastAPI con endpoints para listar y crear visitas técnicas.
- Migración `002_visitas_tecnicas.sql` con la tabla y seis visitas sintéticas.
- Endpoints `/api/libros` conservados para no romper las prácticas anteriores del bootcamp.
- Misma imagen única: React compilado + API + PostgreSQL.

## Endpoints

| Método | Ruta | Respuesta |
|---|---|---|
| GET | `/api/health` | `200 {"status":"ok"}` si la API alcanza la base |
| GET | `/api/version` | Versión desplegada |
| GET | `/api/visitas` | Agenda de visitas técnicas |
| POST | `/api/visitas` | `201` visita creada · `422` datos inválidos |
| GET | `/api/libros` | Lista de libros (compatibilidad) |
| POST | `/api/libros` | `201` libro creado · `409` ISBN duplicado |

## Ejecutar en local

```bash
cp .env.example .env
docker compose up -d --build --wait
```

Abrir <http://localhost:8000>.

## En el reto final

La imagen base `reto-base:1` se construye desde esta misma carpeta. El `Dockerfile` de
`partida/` agrega las migraciones del entorno del reto y mantiene la versión `1.0.0` para no
invalidar el informe sellado. La tabla del dominio es `visitas_tecnicas`.
