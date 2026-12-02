# Ficha de misión — Electricista

| Dato | Valor |
|---|---|
| Dominio | Electricista |
| Identificador (slug) | `electricista` |
| Base de datos | `electricista` |
| Usuario dueño de la base | `electricista_app` |
| Contraseña de la base | está en `compose.yaml` (misión 6: sácala de ahí) |
| Tu app a través del proxy | http://electricista.localhost:8686 |
| Marcador web | http://marcador.localhost:8686 |
| Registro de imágenes | `localhost:9686` |
| Rol de respaldo (misión 6) | `respaldo_electricista` |
| Repositorio restic (misión 6) | `respaldos/restic` (contraseña: `RESTIC_PASSWORD` en `.env`) |
| Rotación de logs (misión 8) | `max-size: 10m`, `max-file: 3` |
| Incidente del runbook (misión 8) | la app responde 503 en /api/health |
