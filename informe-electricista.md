# Informe Operación Go-Live — Electricista

- Slug: `electricista`
- Inicio: 2026-12-02 12:47 · Informe: 2026-12-02 12:57
- XP: 1100 · Nivel: Guardián del Go-Live
- RTO del jefe: 0 min 51 s
- Huella de la base: 24106ca9c3abd96e
- Volumen de datos creado: 2026-12-02T17:47:21Z

| # | Misión | Semana | Superada | Pistas |
|---|---|---|---|---|
| 1 | Reconocimiento | S1 | 2026-12-02 12:49 | 0 |
| 2 | Datos del dominio | S2 | 2026-12-02 12:49 | 0 |
| 3 | Liberación | S4 | 2026-12-02 12:51 | 0 |
| 4 | Dominio y proxy | S3 | 2026-12-02 12:51 | 0 |
| 5 | Configuración y pruebas | S5 | 2026-12-02 12:51 | 0 |
| 6 | Seguridad y respaldo | S6 | 2026-12-02 12:53 | 0 |
| 7 | Despliegue con rollback | S7 | 2026-12-02 12:54 | 0 |
| 8 | Mantenimiento | S8 | 2026-12-02 12:55 | 0 |
| 9 | Jefe final | S1-S8 | 2026-12-02 12:56 | 0 |

## Insignias

- 🛰️ Explorador
- 🧬 Arquitecto de datos
- 📦 Liberador
- 🌐 Domador de DNS
- 🩺 Médico de guardia
- 🔐 Guardián de secretos
- ⏪ Viajero en el tiempo
- 🧰 Mecánico
- 👾 Matajefes
- 🎯 Francotirador (3 misiones sin pistas)
- ⚡ Relámpago (jefe en menos de 10 min)
- 🔎 Auditor (auditoría de dependencias)
- 📓 Cronista (bitácora completa)

## Bitácora — Electricista

### Misión 1 — Reconocimiento

Ejecuté el script de requisitos en Git Bash sobre Windows. La máquina cumple CPU, RAM, disco, arquitectura y Docker; el script marca el sistema operativo porque espera Ubuntu y no encuentra `/etc/os-release`. Usaré ese resultado como evidencia y anotaré la limitación del entorno.

### Misión 2 — Datos del dominio

Creé la tabla `visitas_tecnicas` para la agenda del electricista, con cliente, dirección, fecha, servicio, técnico, presupuesto y materiales. Inserté seis visitas sintéticas. La entidad principal es la visita técnica porque organiza el trabajo diario y de ella derivan los presupuestos y los materiales usados.

### Misión 3 — Liberación

Al arrancar la versión 1.0.0 la app no encontraba la base porque `.env` tenía `POSTGRES_HOST=localhost`; dentro de Compose el host correcto es `db`. Corregí `.env`, reconstruí la imagen con `docker compose up -d --build app` y la migración 002 se aplicó correctamente.

### Misión 4 — Dominio y proxy

El Caddyfile tenía el sitio escrito como `electricista.locahost`, con un error de tipeo que hacía que el navegador no encontrara el sistema. Lo corregí a `electricista.localhost`, recargué Caddy y comprobé `/api/health` a través del proxy con `curl --resolve`. Para producción usaría un dominio propio y un registro DNS de tipo A.

### Misión 5 — Configuración y pruebas

El healthcheck estaba apuntando a `/api/salud`, una ruta que no existe; por eso Docker marcaba el contenedor como no sano. Eliminé ese healthcheck del compose para que se usara el de la imagen, que consulta `/api/health`, y corrí la prueba de humo contra `electricista.localhost:8686`.

### Misión 6 — Seguridad y respaldo

Moví la contraseña de la base desde `compose.yaml` a `.env` y usé la variable `POSTGRES_PASSWORD` en los dos lugares. Creé el rol `respaldo_electricista` con LOGIN y solo permisos SELECT sobre tablas y secuencias. Inicialicé el repositorio restic y guardé un volcado `electricista.dump` cifrado; programaría respaldos diarios y probaría la restauración una vez al mes.

### Misión 7 — Despliegue con rollback

La 1.0.1 intentó aplicar `ALTER TABLE autores`, pero esa tabla no existe, así que la transacción falló y la app se detuvo; el error quedó en los logs. Volví a 1.0.0 usando la imagen del registro local, quité el archivo `003_mejora.sql` de migraciones y el contenedor arrancó sano. La próxima vez automatizaría el rollback en el pipeline.

### Misión 8 — Mantenimiento

Configuré el servicio `app` con `json-file`, `max-size: 10m` y `max-file: 3` para evitar que los logs llenen el disco; esos valores salen de mi ficha. Escribí el runbook para el incidente 503 en `/api/health`, con síntoma, verificación, acciones, escalamiento y cierre. También ejecuté la auditoría de dependencias para el bonus.

### Misión 9 — Jefe final

El jefe vació las tablas de Electricista y arrancó el reloj. Detuve la app, restauré el último volcado `electricista.dump` desde restic con `pg_restore --clean --if-exists`, arranqué la app y comprobé que la huella coincidiera. Mi RTO fue de 51 segundos. Si el respaldo fuera de ayer habría perdido las visitas y presupuestos cargados hoy; agregaría respaldos más frecuentes y pruebas de restauración programadas.

Sello: bd41d92881548dedb3f21e03533f0ac5
