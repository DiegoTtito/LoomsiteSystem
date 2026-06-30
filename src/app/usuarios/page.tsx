"use client";

import { useEffect, useState } from "react";

import {
  LayoutDashboard,
  Users,
  Clock3,
  FileText,
} from "lucide-react";

type Usuario = {
  id: number;
  nombre: string;
  dni: string;
  correo: string;
  puesto: string;
  fechaInicio: string;
  fechaFin: string;
};

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [editandoId, setEditandoId] = useState<number | null>(null);

  const [form, setForm] = useState({
    nombre: "",
    dni: "",
    correo: "",
    puesto: "",
    fechaInicio: "",
    fechaFin: "",
  });

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    const res = await fetch("/api/usuarios");
    const data = await res.json();
    setUsuarios(data);
  };

  const calcularFechaFin = (fechaInicio: string) => {
    if (!fechaInicio) return "";

    const fecha = new Date(fechaInicio);
    fecha.setMonth(fecha.getMonth() + 4);

    return fecha.toISOString().split("T")[0];
  };

  const manejarFechaInicio = (fecha: string) => {
    setForm({
      ...form,
      fechaInicio: fecha,
      fechaFin: calcularFechaFin(fecha),
    });
  };

  const manejarDni = (valor: string) => {
    const soloNumeros = valor.replace(/\D/g, "").slice(0, 8);
    setForm({ ...form, dni: soloNumeros });
  };

  const guardarUsuario = async (e: React.FormEvent) => {
    e.preventDefault();

    if (form.dni.length !== 8) {
      alert("El DNI debe tener exactamente 8 números.");
      return;
    }

    if (!form.fechaInicio || !form.fechaFin) {
      alert("Debe seleccionar la fecha de inicio.");
      return;
    }

    await fetch("/api/usuarios", {
      method: editandoId ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: editandoId,
        ...form,
      }),
    });

    setForm({
      nombre: "",
      dni: "",
      correo: "",
      puesto: "",
      fechaInicio: "",
      fechaFin: "",
    });

    setEditandoId(null);
    cargarUsuarios();
  };

  const editarUsuario = (usuario: Usuario) => {
    setEditandoId(usuario.id);

    setForm({
      nombre: usuario.nombre,
      dni: usuario.dni,
      correo: usuario.correo,
      puesto: usuario.puesto,
      fechaInicio: usuario.fechaInicio.split("T")[0],
      fechaFin: usuario.fechaFin.split("T")[0],
    });
  };

  const eliminarUsuario = async (id: number) => {
    const confirmar = confirm("¿Seguro que deseas eliminar este colaborador?");
    if (!confirmar) return;

    await fetch("/api/usuarios", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    cargarUsuarios();
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setForm({
      nombre: "",
      dni: "",
      correo: "",
      puesto: "",
      fechaInicio: "",
      fechaFin: "",
    });
  };

  const usuariosFiltrados = usuarios.filter((u) =>
    `${u.nombre} ${u.dni} ${u.puesto}`
      .toLowerCase()
      .includes(busqueda.toLowerCase())
  );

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
              className="block rounded-xl bg-gradient-to-r from-blue-600 to-cyan-400 px-4 py-3 font-semibold shadow-lg shadow-blue-900/30"
              href="/usuarios"
            >
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5" />
                Colaboradores
              </div>
            </a>

            <a
              className="block rounded-xl px-4 py-3 text-slate-300 transition hover:bg-blue-900/40 hover:text-white"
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
              Gestión de <span className="text-blue-400">Colaboradores</span>
            </h1>

            <p className="mt-3 text-slate-400">
              Registro, administración y consulta de colaboradores de la empresa.
            </p>
          </div>

          <div className="grid gap-8 xl:grid-cols-[1.6fr_0.8fr]">
            <section className="rounded-2xl border border-blue-800/50 bg-[#0B1B3A]/90 p-7 shadow-xl shadow-black/20">
              <div className="mb-6">
                <h2 className="text-2xl font-bold">Lista de colaboradores</h2>
                <p className="text-sm text-slate-400">
                  Total registrados: {usuarios.length}
                </p>
              </div>

              <input
                className="mb-5 w-full rounded-xl border border-blue-800/60 bg-[#0F234A] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
                placeholder="Buscar por nombre"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />

              <div className="overflow-hidden rounded-2xl border border-blue-800/50">
                <div className="max-h-[500px] overflow-y-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="sticky top-0 bg-[#102653] text-slate-300">
                      <tr>
                        <th className="px-4 py-4">Colaborador</th>
                        <th className="px-4 py-4">DNI</th>
                        <th className="px-4 py-4">Puesto</th>
                        <th className="px-4 py-4">Inicio</th>
                        <th className="px-4 py-4">Fin</th>
                        <th className="px-4 py-4">Estado</th>
                        <th className="px-4 py-4 text-right">Acciones</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-blue-900/60">
                      {usuariosFiltrados.map((u) => (
                        <tr
                          key={u.id}
                          className="bg-[#071633]/60 transition hover:bg-blue-900/30"
                        >
                          <td className="px-4 py-4">
                            <p className="font-semibold text-white">{u.nombre}</p>
                            <p className="text-xs text-slate-400">{u.correo}</p>
                          </td>

                          <td className="px-4 py-4 text-slate-300">{u.dni}</td>
                          <td className="px-4 py-4 text-slate-300">{u.puesto}</td>

                          <td className="px-4 py-4 text-slate-300">
                            {new Date(u.fechaInicio).toLocaleDateString()}
                          </td>

                          <td className="px-4 py-4 text-slate-300">
                            {new Date(u.fechaFin).toLocaleDateString()}
                          </td>

                          <td className="px-4 py-4">
                            <span className="rounded-full bg-blue-500/15 px-3 py-1 text-xs font-semibold text-blue-300">
                              Activo
                            </span>
                          </td>

                          <td className="px-4 py-4">
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => editarUsuario(u)}
                                className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold transition hover:bg-blue-500"
                              >
                                Editar
                              </button>

                              <button
                                onClick={() => eliminarUsuario(u.id)}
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

                  {usuariosFiltrados.length === 0 && (
                    <div className="p-8 text-center text-slate-400">
                      No se encontraron colaboradores.
                    </div>
                  )}
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-blue-800/50 bg-[#0B1B3A]/90 p-7 shadow-xl shadow-black/20">
              <div className="mb-6">
                <h2 className="text-2xl font-bold">
                  {editandoId ? "Editar colaborador" : "Nuevo colaborador"}
                </h2>
                <p className="text-sm text-slate-400">
                  {editandoId
                    ? "Modifica los datos del colaborador seleccionado."
                    : "Completa los datos del colaborador para registrarlo."}
                </p>
              </div>

              <form onSubmit={guardarUsuario} className="space-y-4">
                <input
                  required
                  className="w-full rounded-xl border border-blue-800/60 bg-[#0F234A] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
                  placeholder="Nombre completo"
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                />

                <input
                  required
                  className="w-full rounded-xl border border-blue-800/60 bg-[#0F234A] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
                  placeholder="DNI"
                  value={form.dni}
                  maxLength={8}
                  inputMode="numeric"
                  onChange={(e) => manejarDni(e.target.value)}
                />

                <input
                  required
                  type="email"
                  className="w-full rounded-xl border border-blue-800/60 bg-[#0F234A] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
                  placeholder="Correo electrónico"
                  value={form.correo}
                  onChange={(e) => setForm({ ...form, correo: e.target.value })}
                />

                <input
                  required
                  className="w-full rounded-xl border border-blue-800/60 bg-[#0F234A] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
                  placeholder="Puesto"
                  value={form.puesto}
                  onChange={(e) => setForm({ ...form, puesto: e.target.value })}
                />

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    Fecha de inicio
                  </label>
                  <input
                    required
                    type="date"
                    className="w-full rounded-xl border border-blue-800/60 bg-[#0F234A] px-4 py-3 text-white outline-none focus:border-cyan-400"
                    value={form.fechaInicio}
                    onChange={(e) => manejarFechaInicio(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-400">
                    Fecha de fin
                  </label>
                  <input
                    type="date"
                    required
                    className="w-full rounded-xl border border-blue-800/60 bg-[#0F234A] px-4 py-3 text-white outline-none focus:border-cyan-400"
                    value={form.fechaFin}
                    onChange={(e) => setForm({ ...form, fechaFin: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  className="mt-4 w-full rounded-xl bg-gradient-to-r from-blue-600 to-cyan-400 px-5 py-3 font-bold tracking-wide text-white shadow-lg shadow-blue-900/40 transition hover:scale-[1.01]"
                >
                  {editandoId ? "ACTUALIZAR COLABORADOR" : "GUARDAR COLABORADOR"}
                </button>

                {editandoId && (
                  <button
                    type="button"
                    onClick={cancelarEdicion}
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