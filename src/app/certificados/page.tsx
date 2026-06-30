"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import jsPDF from "jspdf";
import {
  LayoutDashboard,
  Users,
  Clock3,
  FileText,
  Search,
  QrCode,
  Download,
  ShieldCheck,
  X,
  BadgeCheck,
} from "lucide-react";

export default function Certificados() {
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [qrs, setQrs] = useState<Record<number, string>>({});
  const [busqueda, setBusqueda] = useState("");
  const [qrSeleccionado, setQrSeleccionado] = useState<any | null>(null);

  useEffect(() => {
    async function cargarUsuarios() {
      const res = await fetch("/api/usuarios");
      const data = await res.json();

      setUsuarios(data);

      const qrGenerados: Record<number, string> = {};

      for (const usuario of data) {
        const url = `${window.location.origin}/verify/${usuario.id}`;
        qrGenerados[usuario.id] = await QRCode.toDataURL(url);
      }

      setQrs(qrGenerados);
    }

    cargarUsuarios();
  }, []);

  function estadoCertificado(fechaFin: string) {
    const hoy = new Date();
    const fin = new Date(fechaFin);

    hoy.setHours(0, 0, 0, 0);
    fin.setHours(0, 0, 0, 0);

    return fin >= hoy ? "Vigente" : "Vencido";
  }

  function generarPDF(usuario: any, qr: string) {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("CERTIFICADO DE PRÁCTICAS PREPROFESIONALES", 20, 30);

    doc.setFontSize(12);
    doc.text(
      `Se certifica que ${usuario.nombre}, identificado con DNI ${usuario.dni},`,
      20,
      50
    );
    doc.text(
      `realizó prácticas preprofesionales en el puesto de ${usuario.puesto}`,
      20,
      60
    );
    doc.text(
      "en la empresa GRUPO LOOMSITE SOLUCIONES TI S.A.C.S.",
      20,
      70
    );

    doc.text(
      `Fecha de inicio: ${new Date(usuario.fechaInicio).toLocaleDateString()}`,
      20,
      90
    );
    doc.text(
      `Fecha de fin: ${new Date(usuario.fechaFin).toLocaleDateString()}`,
      20,
      100
    );

    doc.text(
      "El presente certificado puede ser validado escaneando el siguiente código QR:",
      20,
      120
    );

    doc.addImage(qr, "PNG", 20, 130, 50, 50);

    doc.text("GRUPO LOOMSITE SOLUCIONES TI S.A.C.S", 20, 200);

    doc.save(`certificado-${usuario.nombre}.pdf`);
  }

  const usuariosFiltrados = usuarios.filter((u) => {
    const texto = `${u.nombre} ${u.dni} ${u.puesto}`.toLowerCase();
    return texto.includes(busqueda.toLowerCase());
  });

  const vigentes = usuarios.filter(
    (u) => estadoCertificado(u.fechaFin) === "Vigente"
  ).length;

  const vencidos = usuarios.filter(
    (u) => estadoCertificado(u.fechaFin) === "Vencido"
  ).length;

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
              className="block rounded-xl px-4 py-3 text-slate-300 transition hover:bg-blue-900/40 hover:text-white"
              href="/asistencia"
            >
              <div className="flex items-center gap-3">
                <Clock3 className="h-5 w-5" />
                Asistencia
              </div>
            </a>

            <a
              className="block rounded-xl bg-gradient-to-r from-blue-600 to-cyan-400 px-4 py-3 font-semibold shadow-lg shadow-blue-900/30"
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
              Gestión de <span className="text-blue-400">Certificados</span>
            </h1>

            <p className="mt-3 text-slate-400">
              Generación de certificados digitales con validación mediante código QR.
            </p>
          </div>

          <div className="mb-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-blue-800/50 bg-[#0B1B3A]/90 p-6 shadow-xl shadow-black/20">
              <p className="text-sm text-slate-400">Total certificados</p>
              <h3 className="mt-2 text-4xl font-extrabold">{usuarios.length}</h3>
            </div>

            <div className="rounded-2xl border border-blue-800/50 bg-[#0B1B3A]/90 p-6 shadow-xl shadow-black/20">
              <p className="text-sm text-slate-400">Certificados vigentes</p>
              <h3 className="mt-2 text-4xl font-extrabold text-green-300">
                {vigentes}
              </h3>
            </div>

            <div className="rounded-2xl border border-blue-800/50 bg-[#0B1B3A]/90 p-6 shadow-xl shadow-black/20">
              <p className="text-sm text-slate-400">Certificados vencidos</p>
              <h3 className="mt-2 text-4xl font-extrabold text-red-300">
                {vencidos}
              </h3>
            </div>
          </div>

          <section className="rounded-2xl border border-blue-800/50 bg-[#0B1B3A]/90 p-7 shadow-xl shadow-black/20">
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold">Certificados disponibles</h2>
                <p className="text-sm text-slate-400">
                  Total encontrados: {usuariosFiltrados.length}
                </p>
              </div>

              <input
                type="text"
                placeholder="Buscar por nombre"
                className="w-full rounded-xl border border-blue-800/60 bg-[#0F234A] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400 md:w-96"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>

            <div className="overflow-hidden rounded-2xl border border-blue-800/50">
              <div className="max-h-[520px] overflow-y-auto">
                <table className="w-full text-left text-sm">
                  <thead className="sticky top-0 bg-[#102653] text-slate-300">
                    <tr>
                      <th className="px-4 py-4">Colaborador</th>
                      <th className="px-4 py-4">DNI</th>
                      <th className="px-4 py-4">Puesto</th>
                      <th className="px-4 py-4">Periodo</th>
                      <th className="px-4 py-4">Estado</th>
                      <th className="px-4 py-4 text-right">Acciones</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-blue-900/60">
                    {usuariosFiltrados.map((u) => {
                      const estado = estadoCertificado(u.fechaFin);

                      return (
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
                            <p>
                              {new Date(u.fechaInicio).toLocaleDateString()}
                            </p>
                            <p className="text-xs text-slate-500">
                              hasta {new Date(u.fechaFin).toLocaleDateString()}
                            </p>
                          </td>

                          <td className="px-4 py-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${estado === "Vigente"
                                  ? "bg-green-500/15 text-green-300"
                                  : "bg-red-500/15 text-red-300"
                                }`}
                            >
                              {estado}
                            </span>
                          </td>

                          <td className="px-4 py-4">
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() =>
                                  setQrSeleccionado({
                                    usuario: u,
                                    qr: qrs[u.id],
                                  })
                                }
                                className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold transition hover:bg-blue-500"
                              >
                                Ver QR
                              </button>

                              <a
                                href={`/verify/${u.id}`}
                                target="_blank"
                                className="rounded-lg border border-blue-700 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:bg-blue-900/40"
                              >
                                Verificar
                              </a>

                              <button
                                onClick={() => generarPDF(u, qrs[u.id])}
                                className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-400 px-3 py-2 text-xs font-semibold transition hover:scale-[1.02]"
                              >
                                Descargar PDF
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {usuariosFiltrados.length === 0 && (
                  <div className="p-8 text-center text-slate-400">
                    No se encontraron certificados.
                  </div>
                )}
              </div>
            </div>
          </section>
        </section>
      </div>

      {qrSeleccionado && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-md rounded-2xl border border-blue-800/50 bg-[#0B1B3A] p-7 text-center shadow-2xl">
            <h3 className="text-2xl font-bold">Código QR del certificado</h3>
            <p className="mt-2 text-sm text-slate-400">
              {qrSeleccionado.usuario.nombre}
            </p>

            {qrSeleccionado.qr && (
              <img
                src={qrSeleccionado.qr}
                alt="Código QR"
                className="mx-auto mt-6 h-56 w-56 rounded-xl bg-white p-3"
              />
            )}

            <div className="mt-6 flex gap-3">
              <a
                href={`/verify/${qrSeleccionado.usuario.id}`}
                target="_blank"
                className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold transition hover:bg-blue-500"
              >
                Verificar
              </a>

              <button
                onClick={() => setQrSeleccionado(null)}
                className="w-full rounded-xl border border-blue-800/60 px-4 py-3 text-sm font-bold text-slate-300 transition hover:bg-blue-900/40"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}