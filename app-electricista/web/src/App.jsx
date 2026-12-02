import { useEffect, useState } from "react";

const VACIO = {
  cliente: "",
  direccion: "",
  fecha: "",
  tipo_servicio: "",
  tecnico: "",
  presupuesto: "",
  materiales: "",
};

const TIPOS = [
  "Instalación de tablero",
  "Reparación de cortocircuito",
  "Colocación de luminarias",
  "Mantenimiento preventivo",
  "Instalación de aire acondicionado",
  "Revisión de puesta a tierra",
  "Otro",
];

const TECNICOS = ["Técnico Norte", "Técnico Sur", "Técnico Centro"];

const moneda = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

function formatearFecha(valor) {
  if (!valor) return "—";
  const [anio, mes, dia] = valor.slice(0, 10).split("-");
  return `${dia}/${mes}/${anio}`;
}

export default function App() {
  const [visitas, setVisitas] = useState([]);
  const [version, setVersion] = useState("…");
  const [form, setForm] = useState(VACIO);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);

  async function cargar() {
    const respuesta = await fetch("/api/visitas");
    if (!respuesta.ok) throw new Error("No se pudo cargar la agenda de visitas.");
    setVisitas(await respuesta.json());
  }

  useEffect(() => {
    cargar()
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));
    fetch("/api/version")
      .then((r) => r.json())
      .then((d) => setVersion(d.version))
      .catch(() => setVersion("sin datos"));
  }, []);

  async function guardar(evento) {
    evento.preventDefault();
    setError("");
    setGuardando(true);
    try {
      const respuesta = await fetch("/api/visitas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          presupuesto: Number(form.presupuesto),
        }),
      });
      if (!respuesta.ok) {
        const cuerpo = await respuesta.json().catch(() => ({}));
        setError(
          typeof cuerpo.detail === "string"
            ? cuerpo.detail
            : "Revisá los datos: hay campos incompletos o inválidos.",
        );
        return;
      }
      setForm(VACIO);
      await cargar();
    } catch {
      setError("No se pudo guardar la visita. Verificá la conexión con el servidor.");
    } finally {
      setGuardando(false);
    }
  }

  const campo = (nombre) => ({
    name: nombre,
    value: form[nombre],
    onChange: (e) => setForm({ ...form, [nombre]: e.target.value }),
    required: true,
  });

  const totalPresupuesto = visitas.reduce(
    (total, visita) => total + Number(visita.presupuesto || 0),
    0,
  );
  const hoy = new Date().toISOString().slice(0, 10);
  const proxima = visitas.find((visita) => visita.fecha >= hoy) || visitas[0];

  return (
    <>
      <style>{`
        :root {
          color-scheme: light;
          --tinta: #0f172a;
          --tinta-suave: #475569;
          --borde: #dbe3ef;
          --fondo: #f4f7fb;
          --panel: #ffffff;
          --azul: #1d4ed8;
          --azul-oscuro: #172554;
          --ambar: #f59e0b;
          --verde: #15803d;
        }
        * { box-sizing: border-box; }
        body { margin: 0; background: var(--fondo); color: var(--tinta); }
        .app-shell {
          min-height: 100vh;
          padding: 2rem 1rem 3rem;
          font-family: Inter, system-ui, -apple-system, "Segoe UI", sans-serif;
          background:
            radial-gradient(circle at 10% 0%, rgba(29, 78, 216, 0.12), transparent 32rem),
            radial-gradient(circle at 95% 8%, rgba(245, 158, 11, 0.14), transparent 28rem),
            var(--fondo);
        }
        .contenedor { width: min(1120px, 100%); margin: 0 auto; }
        .hero {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1rem;
          padding: 1.5rem;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 1.25rem;
          background: linear-gradient(135deg, var(--azul-oscuro), #1e3a8a 55%, #1d4ed8);
          color: white;
          box-shadow: 0 18px 50px rgba(15, 23, 42, 0.18);
        }
        .eyebrow {
          margin: 0 0 0.5rem;
          color: #fcd34d;
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }
        h1 { margin: 0; font-size: clamp(2rem, 5vw, 3.2rem); letter-spacing: -0.04em; }
        .subtitulo { margin: 0.5rem 0 0; max-width: 42rem; color: #dbeafe; }
        .version {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.55rem 0.8rem;
          border: 1px solid rgba(255, 255, 255, 0.24);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.10);
          color: #eff6ff;
          font-size: 0.85rem;
          white-space: nowrap;
        }
        .punto { width: 0.5rem; height: 0.5rem; border-radius: 999px; background: #4ade80; }
        .stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.85rem;
          margin: 1rem 0;
        }
        .stat {
          padding: 1rem 1.1rem;
          border: 1px solid var(--borde);
          border-radius: 1rem;
          background: var(--panel);
          box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);
        }
        .stat span { display: block; color: var(--tinta-suave); font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; }
        .stat strong { display: block; margin-top: 0.35rem; font-size: 1.35rem; letter-spacing: -0.03em; }
        .stat small { display: block; margin-top: 0.15rem; color: var(--tinta-suave); }
        .panel {
          margin-top: 1rem;
          padding: 1.25rem;
          border: 1px solid var(--borde);
          border-radius: 1.15rem;
          background: var(--panel);
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
        }
        .panel-cabecera { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0.5rem; margin-bottom: 1rem; }
        .panel h2 { margin: 0; font-size: 1.15rem; letter-spacing: -0.02em; }
        .panel-cabecera p { margin: 0; color: var(--tinta-suave); font-size: 0.9rem; }
        .form-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.85rem; }
        .field { display: grid; gap: 0.35rem; }
        .field span { color: var(--tinta-suave); font-size: 0.8rem; font-weight: 700; }
        .field input, .field select, .field textarea {
          width: 100%;
          padding: 0.7rem 0.75rem;
          border: 1px solid #cbd5e1;
          border-radius: 0.65rem;
          background: #fff;
          color: var(--tinta);
          font: inherit;
        }
        .field input:focus, .field select:focus, .field textarea:focus {
          outline: 3px solid rgba(29, 78, 216, 0.18);
          border-color: var(--azul);
        }
        .field textarea { resize: vertical; min-height: 4.5rem; }
        .ancho { grid-column: 1 / -1; }
        .acciones { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; margin-top: 1rem; }
        .btn {
          border: 0;
          border-radius: 0.7rem;
          padding: 0.75rem 1.1rem;
          background: linear-gradient(135deg, #1d4ed8, #1e40af);
          color: white;
          font: inherit;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 8px 18px rgba(29, 78, 216, 0.24);
        }
        .btn:hover { filter: brightness(1.06); }
        .btn:disabled { cursor: wait; opacity: 0.65; }
        .error { margin: 0; color: #b91c1c; font-size: 0.9rem; font-weight: 700; }
        .tecnicos { display: flex; flex-wrap: wrap; gap: 0.45rem; }
        .tech {
          padding: 0.4rem 0.65rem;
          border: 1px solid #bfdbfe;
          border-radius: 999px;
          background: #eff6ff;
          color: #1e40af;
          font-size: 0.8rem;
          font-weight: 700;
        }
        .tabla-wrap { overflow-x: auto; border: 1px solid var(--borde); border-radius: 0.8rem; }
        table { width: 100%; min-width: 860px; border-collapse: collapse; font-size: 0.9rem; }
        th { background: #f8fafc; color: var(--tinta-suave); font-size: 0.72rem; letter-spacing: 0.07em; text-align: left; text-transform: uppercase; }
        th, td { padding: 0.8rem 0.75rem; border-bottom: 1px solid #eef2f7; vertical-align: top; }
        tbody tr:last-child td { border-bottom: 0; }
        tbody tr:hover { background: #f8fbff; }
        .cliente { font-weight: 800; }
        .materiales { max-width: 16rem; color: var(--tinta-suave); }
        .precio { white-space: nowrap; font-weight: 800; color: var(--verde); }
        .vacio { padding: 1.5rem; text-align: center; color: var(--tinta-suave); }
        .nota { margin: 1rem 0 0; color: var(--tinta-suave); font-size: 0.82rem; }
        @media (max-width: 820px) {
          .stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .form-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 560px) {
          .app-shell { padding-top: 1rem; }
          .hero { padding: 1.15rem; }
          .stats, .form-grid { grid-template-columns: 1fr; }
          .panel { padding: 1rem; }
        }
      `}</style>

      <main className="app-shell">
        <div className="contenedor">
          <header className="hero">
            <div>
              <p className="eyebrow">Operación Go-Live</p>
              <h1>Electricista</h1>
              <p className="subtitulo">
                Agenda de visitas técnicas, presupuestos, materiales y técnicos disponibles.
              </p>
            </div>
            <div className="version">
              <span className="punto" aria-hidden="true" />
              Versión desplegada: <strong>{version}</strong>
            </div>
          </header>

          <section className="stats" aria-label="Resumen de la agenda">
            <div className="stat">
              <span>Visitas agendadas</span>
              <strong>{visitas.length}</strong>
              <small>en la base de datos</small>
            </div>
            <div className="stat">
              <span>Presupuesto total</span>
              <strong>{moneda.format(totalPresupuesto)}</strong>
              <small>suma de las visitas</small>
            </div>
            <div className="stat">
              <span>Próxima visita</span>
              <strong>{proxima ? formatearFecha(proxima.fecha) : "—"}</strong>
              <small>{proxima ? proxima.cliente : "sin visitas"}</small>
            </div>
            <div className="stat">
              <span>Técnicos disponibles</span>
              <div className="tecnicos" style={{ marginTop: "0.45rem" }}>
                {TECNICOS.map((tecnico) => (
                  <span className="tech" key={tecnico}>{tecnico}</span>
                ))}
              </div>
            </div>
          </section>

          <section className="panel">
            <div className="panel-cabecera">
              <h2>Nueva visita técnica</h2>
              <p>Completá los datos para agendar el trabajo.</p>
            </div>
            <form onSubmit={guardar}>
              <div className="form-grid">
                <label className="field">
                  <span>Cliente</span>
                  <input placeholder="Nombre del cliente" {...campo("cliente")} />
                </label>
                <label className="field">
                  <span>Dirección</span>
                  <input placeholder="Calle y número" {...campo("direccion")} />
                </label>
                <label className="field">
                  <span>Fecha</span>
                  <input type="date" {...campo("fecha")} />
                </label>
                <label className="field">
                  <span>Tipo de servicio</span>
                  <select {...campo("tipo_servicio")}>
                    <option value="">Seleccioná un servicio</option>
                    {TIPOS.map((tipo) => (
                      <option value={tipo} key={tipo}>{tipo}</option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Técnico</span>
                  <select {...campo("tecnico")}>
                    <option value="">Seleccioná un técnico</option>
                    {TECNICOS.map((tecnico) => (
                      <option value={tecnico} key={tecnico}>{tecnico}</option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Presupuesto (ARS)</span>
                  <input type="number" min="0" step="0.01" placeholder="0" {...campo("presupuesto")} />
                </label>
                <label className="field ancho">
                  <span>Materiales</span>
                  <textarea
                    placeholder="Materiales usados o previstos para la visita"
                    {...campo("materiales")}
                  />
                </label>
              </div>
              <div className="acciones">
                <button className="btn" type="submit" disabled={guardando}>
                  {guardando ? "Guardando…" : "Agregar visita"}
                </button>
                {error && <p className="error" role="alert">{error}</p>}
              </div>
            </form>
          </section>

          <section className="panel">
            <div className="panel-cabecera">
              <h2>Agenda de visitas</h2>
              <p>{cargando ? "Cargando…" : `${visitas.length} visita(s) registrada(s)`}</p>
            </div>
            <div className="tabla-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Cliente</th>
                    <th>Dirección</th>
                    <th>Servicio</th>
                    <th>Técnico</th>
                    <th>Presupuesto</th>
                    <th>Materiales</th>
                  </tr>
                </thead>
                <tbody>
                  {visitas.map((visita) => (
                    <tr key={visita.id}>
                      <td>{formatearFecha(visita.fecha)}</td>
                      <td className="cliente">{visita.cliente}</td>
                      <td>{visita.direccion}</td>
                      <td>{visita.tipo_servicio}</td>
                      <td>{visita.tecnico}</td>
                      <td className="precio">{moneda.format(Number(visita.presupuesto))}</td>
                      <td className="materiales">{visita.materiales}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!cargando && visitas.length === 0 && (
                <p className="vacio">Todavía no hay visitas agendadas.</p>
              )}
            </div>
            <p className="nota">
              Los datos se guardan en PostgreSQL, en la tabla <code>visitas_tecnicas</code>.
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
