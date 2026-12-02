-- Migración 002: agenda de visitas técnicas del dominio Electricista.
-- Datos sintéticos: clientes, direcciones y técnicos inventados.

CREATE TABLE visitas_tecnicas (
    id             SERIAL PRIMARY KEY,
    cliente        VARCHAR(80)  NOT NULL,
    direccion      VARCHAR(120) NOT NULL,
    fecha          DATE         NOT NULL,
    tipo_servicio  VARCHAR(60)  NOT NULL,
    tecnico        VARCHAR(80)  NOT NULL,
    presupuesto    NUMERIC(10,2) NOT NULL,
    materiales     TEXT         NOT NULL
);

INSERT INTO visitas_tecnicas
    (cliente, direccion, fecha, tipo_servicio, tecnico, presupuesto, materiales)
VALUES
    ('Cliente Demo 1', 'Calle Falsa 101', '2026-12-03', 'Instalación de tablero', 'Técnico Norte', 185000.00, 'Tablero, térmicas, cable 2,5 mm'),
    ('Cliente Demo 2', 'Av. Ejemplo 202', '2026-12-04', 'Reparación de cortocircuito', 'Técnico Sur', 42000.00, 'Cinta aisladora, borneras, cable 1,5 mm'),
    ('Cliente Demo 3', 'Pasaje Modelo 303', '2026-12-05', 'Colocación de luminarias', 'Técnico Centro', 76000.00, 'Luminarias LED, canalización, conectores'),
    ('Cliente Demo 4', 'Ruta Sintética 404', '2026-12-09', 'Mantenimiento preventivo', 'Técnico Norte', 58000.00, 'Llaves diferenciales, limpieza de contactos'),
    ('Cliente Demo 5', 'Calle Muestra 505', '2026-12-11', 'Instalación de aire acondicionado', 'Técnico Sur', 240000.00, 'Cable 4 mm, disyuntor, cañería'),
    ('Cliente Demo 6', 'Av. Ficticia 606', '2026-12-12', 'Revisión de puesta a tierra', 'Técnico Centro', 35000.00, 'Jabalina, conductor verde/amarillo, mediciones');
