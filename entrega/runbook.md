# Runbook — Electricista

## Síntoma

La app responde 503 en `/api/health`; el proxy sigue arriba, pero el sistema no permite consultar la agenda de visitas técnicas ni los presupuestos.

## Verificación

Revisar `docker compose ps` y `docker compose logs app`; confirmar que la base responde con `pg_isready` y que el contenedor `app` está en estado healthy. Probar `curl --resolve electricista.localhost:8686:127.0.0.1 http://electricista.localhost:8686/api/health` y consultar las migraciones aplicadas.

## Acciones

Reiniciar el servicio `app`, revisar las variables de `.env` (`POSTGRES_HOST=db` y `POSTGRES_PASSWORD`), comprobar que la migración `002_visitas_tecnicas` esté aplicada y verificar el espacio en disco. Si la base no responde, reiniciar `db` y esperar su healthcheck.

## Escalamiento

Si el incidente persiste más de 15 minutos, avisar al responsable de infraestructura y al dueño del sistema Electricista, adjuntando los logs, la hora de inicio y las acciones realizadas.

## Cierre

Registrar la causa, la acción aplicada y el tiempo de recuperación; actualizar la bitácora y confirmar que la agenda de visitas y los presupuestos vuelven a estar disponibles.
