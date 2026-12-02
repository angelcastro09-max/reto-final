# Reto final — Operación Go-Live (Electricista)

Entrega del reto final de trimestre del bootcamp de Implantación del Software.

## Resultado

- **Dominio:** Electricista
- **Slug:** `electricista`
- **Misiones superadas:** 9/9
- **XP:** 1100
- **Nivel:** Guardián del Go-Live
- **Pistas usadas:** 0
- **RTO del jefe final:** 0 min 51 s
- **Insignias:** Explorador, Arquitecto de datos, Liberador, Domador de DNS, Médico de guardia, Guardián de secretos, Viajero en el tiempo, Mecánico, Matajefes, Francotirador, Relámpago, Auditor y Cronista.

## Entregable principal

- [`informe-electricista.md`](informe-electricista.md) — informe sellado que se entrega al instructor.

## Adaptación de la interfaz al dominio

La app ya no muestra “Biblioteca” ni “Agregar libro”. La pantalla principal ahora es
**Electricista — Agenda de visitas técnicas** y permite consultar y agregar visitas con cliente,
dirección, fecha, servicio, técnico, presupuesto y materiales.

El código fuente de esa adaptación está en [`app-electricista/`](app-electricista/README.md).
La app conserva la versión `1.0.0`, los endpoints `/api/health` y `/api/version`, y la tabla
`visitas_tecnicas`, para que el informe sellado y las verificaciones del reto sigan siendo válidos.

## Contenido de `entrega/`

Artefactos sanitizados de la solución, sin secretos:

- `ficha.md` — datos del dominio y del entorno.
- `bitacora.md` — bitácora de las 9 misiones.
- `migraciones/002_visitas_tecnicas.sql` — migración del dominio.
- `compose.yaml`, `Dockerfile`, `caddy/Caddyfile` — configuración final.
- `runbook.md` — runbook del incidente 503.
- `evidencias/` — requisitos, prueba de humo y auditoría de dependencias.
- `marcador/estado.json` — estado final del marcador.
- `entrega-1.0.1/003_mejora.sql` — migración que provocó el rollback.

## Resumen de lo realizado

1. **Reconocimiento:** evidencia del script de requisitos de la semana 1.
2. **Datos del dominio:** tabla `visitas_tecnicas` con agenda, cliente, técnico, presupuesto y materiales; 6 filas sintéticas.
3. **Liberación:** corregido `POSTGRES_HOST=localhost` a `db`; app 1.0.0 construida con la migración 002.
4. **Dominio y proxy:** corregido `electricista.locahost` a `electricista.localhost` en Caddy.
5. **Configuración y pruebas:** reemplazado el healthcheck inválido `/api/salud` por el healthcheck de la imagen; prueba de humo completa.
6. **Seguridad y respaldo:** contraseña movida a `.env`, rol `respaldo_electricista` de solo lectura y respaldo cifrado con restic.
7. **Despliegue con rollback:** publicadas 1.0.0 y 1.0.1; la 003 falló por `autores` inexistente y se volvió a 1.0.0 desde el registro.
8. **Mantenimiento:** rotación de logs `10m`/`3`, runbook del incidente 503 y auditoría con `pip-audit`.
9. **Jefe final:** truncado de tablas, restauración desde restic y verificación de huella; RTO 51 s.

## Verificación

Desde la raíz de este repositorio, en Git Bash:

```bash
MSYS_NO_PATHCONV=1 ./reto sello informe-electricista.md
```

Para revisar el entorno completo se necesita Docker y el resto del bootcamp (`referencia/`, semanas 1-8). En Windows/Git Bash, usar `MSYS_NO_PATHCONV=1` para que restic reciba la ruta `/r/restic` correctamente.

## Nota sobre la app

La app es la aplicación de referencia del bootcamp (biblioteca). El dominio Electricista se implementa en la capa de datos con la migración `002_visitas_tecnicas.sql`; por eso el frontend sigue mostrando libros.

## Seguridad

No se incluyen `partida/.env`, `partida/.reto/` ni `partida/respaldos/`: contienen contraseñas y el respaldo cifrado. Se incluye `entrega/.env.example` como plantilla.
