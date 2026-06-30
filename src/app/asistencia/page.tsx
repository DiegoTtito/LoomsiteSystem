"use client";

import { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import {
  LayoutDashboard,
  Users,
  Clock3,
  FileText,
  ChevronDown,
} from "lucide-react";

export default function Asistencia() {
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [asistencias, setAsistencias] = useState<any[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [fechaFiltro, setFechaFiltro] = useState("");
  const [editandoId, setEditandoId] = useState<number | null>(null);

  const hoy = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    usuarioId: "",
    fecha: hoy,
    entrada: "",
    salida: "",
    estado: "Asistió",
    observacion: "",
  });

  async function cargarDatos() {
    const resUsuarios = await fetch("/api/usuarios");
    const dataUsuarios = await resUsuarios.json();
    setUsuarios(dataUsuarios);

    const resAsistencia = await fetch("/api/asistencia");
    const dataAsistencia = await resAsistencia.json();
    setAsistencias(dataAsistencia);
  }

  useEffect(() => {
    cargarDatos();
  }, []);

  function calcularEstado(horaEntrada: string) {
    if (!horaEntrada) return "Faltó";
    return horaEntrada > "08:30" ? "Tardanza" : "Asistió";
  }

  function limpiarFormulario() {
    setForm({
      usuarioId: "",
      fecha: hoy,
      entrada: "",
      salida: "",
      estado: "Asistió",
      observacion: "",
    });
    setEditandoId(null);
  }

  async function registrarAsistencia(e: React.FormEvent) {
    e.preventDefault();

    const method = editandoId ? "PUT" : "POST";

    const res = await fetch("/api/asistencia", {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: editandoId,
        ...form,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error);
      return;
    }

    limpiarFormulario();
    cargarDatos();
  }

  function editarAsistencia(a: any) {
    setEditandoId(a.id);

    setForm({
      usuarioId: String(a.usuarioId),
      fecha: new Date(a.fecha).toISOString().split("T")[0],
      entrada: a.entrada ? new Date(a.entrada).toTimeString().slice(0, 5) : "",
      salida: a.salida ? new Date(a.salida).toTimeString().slice(0, 5) : "",
      estado: a.estado || "Asistió",
      observacion: a.observacion || "",
    });
  }

  async function eliminarAsistencia(id: number) {
    const confirmar = confirm("¿Desea eliminar este registro de asistencia?");
    if (!confirmar) return;

    await fetch("/api/asistencia", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    cargarDatos();
  }

  const asistenciasFiltradas = asistencias.filter((a) => {
    const texto =
      `${a.usuario?.nombre} ${a.usuario?.dni} ${a.usuario?.puesto} ${a.estado}`.toLowerCase();

    const coincideTexto = texto.includes(busqueda.toLowerCase());

    const fechaAsistencia = new Date(a.fecha).toISOString().split("T")[0];
    const coincideFecha = fechaFiltro ? fechaAsistencia === fechaFiltro : true;

    return coincideTexto && coincideFecha;
  });

  function exportarExcel() {
    const datos = asistenciasFiltradas.map((a) => ({
      Colaborador: a.usuario?.nombre,
      DNI: a.usuario?.dni,
      Puesto: a.usuario?.puesto,
      Fecha: new Date(a.fecha).toLocaleDateString(),
      Entrada: a.entrada
        ? new Date(a.entrada).toLocaleTimeString()
        : "No registrada",
      Salida: a.salida
        ? new Date(a.salida).toLocaleTimeString()
        : "No registrada",
      Estado: a.estado,
      Observacion: a.observacion,
    }));

    const worksheet = XLSX.utils.json_to_sheet(datos);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Asistencias");
    XLSX.writeFile(workbook, "asistencias.xlsx");
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#071633] via-[#0B1B3A] to-[#071633] text-white">
      <div className="flex">
        <aside className="hidden md:flex min-h-screen w-72 flex-col border-r border-blue-900/50 bg-[#08152F]/90 px-6 py-6">
          <div className="mb-10">
            <h1 className="text-2xl font-extrabold tracking-wide">Loomsite</h1>
            <p className="text-sm text-slate-400">Sistema RR.HH.</p>
          </div>

          <nav className="space-y-3">
            <a
              className="block rounded-xl px-4 py-3 text-slate-300 transition hover:bg-blue-900/40 hover:text-white"
              href="/"
            >
              <div className="flex items-center gap-3">
                <LayoutDashboard className="h-5 w-5" />
                Dashboard
              </div>
            </a>

            <a
              className="block rounded-xl px-4 py-3 text-slate-300 transition hover:bg-blue-900/40 hover:text-white"
              href="/usuarios"
            >
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5" />
                Colaboradores
              </div>
            </a>

            <a
              className="block rounded-xl bg-gradient-to-r from-blue-600 to-cyan-400 px-4 py-3 font-semibold shadow-lg shadow-blue-900/30"
              href="/asistencia"
            >
              <div className="flex items-center gap-3">
                <Clock3 className="h-5 w-5" />
                Asistencia
              </div>
            </a>

            <a
              className="block rounded-xl px-4 py-3 text-slate-300 transition hover:bg-blue-900/40 hover:text-white"
              href="/certificados"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5" />
                Certificados
              </div>
            </a>
          </nav>
        </aside>

        <section className="flex-1 px-8 py-8">
          <div className="mb-8">
            <span className="rounded-full border border-blue-500/50 bg-blue-500/10 px-4 py-1 text-sm font-semibold text-blue-300">
              Módulo de Recursos Humanos
            </span>

            <h1 className="mt-5 text-5xl font-extrabold">
              Control de <span className="text-blue-400">Asistencia</span>
            </h1>

            <p className="mt-3 text-slate-400">
              Registro, consulta y administración de asistencias, tardanzas y faltas.
            </p>
          </div>

          <div className="grid gap-8 xl:grid-cols-[1.6fr_0.8fr]">
            <section className="rounded-2xl border border-blue-800/50 bg-[#0B1B3A]/90 p-7 shadow-xl shadow-black/20">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Historial de asistencia</h2>
                  <p className="text-sm text-slate-400">
                    Total registros: {asistenciasFiltradas.length}
                  </p>
                </div>

                <button
                  onClick={exportarExcel}
                  className="rounded-xl bg-green-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-green-500"
                >
                  Exportar Excel
                </button>
              </div>

              <div className="mb-5 grid gap-3 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="Buscar por nombre"
                  className="w-full rounded-xl border border-blue-800/60 bg-[#0F234A] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                />

                <input
                  type="date"
                  className="w-full rounded-xl border border-blue-800/60 bg-[#0F234A] px-4 py-3 text-white outline-none focus:border-cyan-400"
                  value={fechaFiltro}
                  onChange={(e) => setFechaFiltro(e.target.value)}
                />
              </div>

              {fechaFiltro && (
                <button
                  onClick={() => setFechaFiltro("")}
                  className="mb-5 rounded-xl border border-blue-800/60 px-4 py-2 text-sm text-slate-300 transition hover:bg-blue-900/40"
                >
                  Limpiar filtro de fecha
                </button>
              )}

              <div className="overflow-hidden rounded-2xl border border-blue-800/50">
                <div className="max-h-[500px] overflow-y-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="sticky top-0 bg-[#102653] text-slate-300">
                      <tr>
                        <th className="px-4 py-4">Colaborador</th>
                        <th className="px-4 py-4">Fecha</th>
                        <th className="px-4 py-4">Entrada</th>
                        <th className="px-4 py-4">Salida</th>
                        <th className="px-4 py-4">Estado</th>
                        <th className="px-4 py-4 text-right">Acciones</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-blue-900/60">
                      {asistenciasFiltradas.map((a) => (
                        <tr
                          key={a.id}
                          className="bg-[#071633]/60 transition hover:bg-blue-900/30"
                        >
                          <td className="px-4 py-4">
                            <p className="font-semibold text-white">{a.usuario?.nombre}</p>
                            <p className="text-xs text-slate-400">{a.usuario?.puesto}</p>
                          </td>

                          <td className="px-4 py-4 text-slate-300">
                            {new Date(a.fecha).toLocaleDateString()}
                          </td>

                          <td className="px-4 py-4 text-slate-300">
                            {a.entrada
                              ? new Date(a.entrada).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                              : "No registrada"}
                          </td>

                          <td className="px-4 py-4 text-slate-300">
                            {a.salida
                              ? new Date(a.salida).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                              : "No registrada"}
                          </td>

                          <td className="px-4 py-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${a.estado === "Asistió"
                                ? "bg-green-500/15 text-green-300"
                                : a.estado === "Tardanza"
                                  ? "bg-yellow-500/15 text-yellow-300"
                                  : "bg-red-500/15 text-red-300"
                                }`}
                            >
                              {a.estado}
                            </span>
                          </td>

                          <td className="px-4 py-4">
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => editarAsistencia(a)}
                                className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold transition hover:bg-blue-500"
                              >
                                Editar
                              </button>

                              <button
                                onClick={() => eliminarAsistencia(a.id)}
                                className="rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold transition hover:bg-red-500"
                              >
                                Eliminar
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {asistenciasFiltradas.length === 0 && (
                    <div className="p-8 text-center text-slate-400">
                      No se encontraron registros de asistencia.
                    </div>
                  )}
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-blue-800/50 bg-[#0B1B3A]/90 p-7 shadow-xl shadow-black/20">
              <div className="mb-6">
                <h2 className="text-2xl font-bold">
                  {editandoId ? "Editar asistencia" : "Registrar asistencia"}
                </h2>
                <p className="text-sm text-slate-400">
                  Completa el registro de entrada y salida del colaborador.
                </p>
              </div>

              <form onSubmit={registrarAsistencia} className="space-y-4">
                <div className="relative">
                  <select
                    required
                    value={form.usuarioId}
                    onChange={(e) => setForm({ ...form, usuarioId: e.target.value })}
                    className="w-full appearance-none rounded-xl border border-blue-800/60 bg-[#0F234A] px-4 py-3 pr-12 text-white outline-none focus:border-cyan-400"
                  >
                    <option value="">Seleccione un colaborador</option>

                    {usuarios.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.nombre} - {u.puesto}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={20}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">Fecha</label>
                  <input
                    type="date"
                    required
                    className="w-full rounded-xl border border-blue-800/60 bg-[#0F234A] px-4 py-3 text-white outline-none focus:border-cyan-400"
                    value={form.fecha}
                    onChange={(e) => setForm({ ...form, fecha: e.target.value })}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    Hora de entrada
                  </label>
                  <input
                    type="time"
                    className="w-full rounded-xl border border-blue-800/60 bg-[#0F234A] px-4 py-3 text-white outline-none focus:border-cyan-400"
                    value={form.entrada}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        entrada: e.target.value,
                        estado: calcularEstado(e.target.value),
                      })
                    }
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    Hora de salida
                  </label>
                  <input
                    type="time"
                    className="w-full rounded-xl border border-blue-800/60 bg-[#0F234A] px-4 py-3 text-white outline-none focus:border-cyan-400"
                    value={form.salida}
                    onChange={(e) => setForm({ ...form, salida: e.target.value })}
                  />
                </div>

                <div className="relative">
                  <select
                    value={form.estado}
                    onChange={(e) => setForm({ ...form, estado: e.target.value })}
                    className="w-full appearance-none rounded-xl border border-blue-800/60 bg-[#0F234A] px-4 py-3 pr-12 text-white outline-none focus:border-cyan-400"
                  >
                    <option value="Asistió">Asistió</option>
                    <option value="Tardanza">Tardanza</option>
                    <option value="Faltó">Faltó</option>
                  </select>

                  <ChevronDown
                    size={20}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">Observación</label>
                  <textarea
                    placeholder="Opcional"
                    className="min-h-24 w-full rounded-xl border border-blue-800/60 bg-[#0F234A] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
                    value={form.observacion}
                    onChange={(e) => setForm({ ...form, observacion: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-cyan-400 px-5 py-3 font-bold tracking-wide text-white shadow-lg shadow-blue-900/40 transition hover:scale-[1.01]"
                >
                  {editandoId ? "ACTUALIZAR ASISTENCIA" : "GUARDAR ASISTENCIA"}
                </button>

                {editandoId && (
                  <button
                    type="button"
                    onClick={limpiarFormulario}
                    className="w-full rounded-xl border border-blue-800/60 px-5 py-3 font-bold text-slate-300 transition hover:bg-blue-900/40 hover:text-white"
                  >
                    CANCELAR EDICIÓN
                  </button>
                )}
              </form>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}