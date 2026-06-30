import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  Clock3,
  FileText,
  UserPlus,
  QrCode,
  CheckCircle2,
} from "lucide-react";

export default function Home() {
  const stats = [
    {
      title: "Colaboradores",
      value: 3,
      icon: <Users className="h-6 w-6 text-cyan-300" />,
      detail: "Colaboradores registrados",
      status: "Activo",
    },
    {
      title: "Asistencias",
      value: 3,
      icon: <Clock3 className="h-6 w-6 text-cyan-300" />,
      detail: "Registros procesados",
      status: "Actualizado",
    },
    {
      title: "Certificados",
      value: 3,
      icon: <FileText className="h-6 w-6 text-cyan-300" />,
      detail: "Documentos con QR",
      status: "Verificables",
    },
  ];

  const quickActions = [
    {
      title: "Registrar colaborador",
      description: "Agregar nuevo personal al sistema.",
      href: "/usuarios",
      icon: <UserPlus className="h-5 w-5 text-cyan-300" />,
    },
    {
      title: "Registrar asistencia",
      description: "Controlar entrada, salida y tardanzas.",
      href: "/asistencia",
      icon: <Clock3 className="h-5 w-5 text-cyan-300" />,
    },
    {
      title: "Gestionar certificados",
      description: "Generar PDF y validar documentos.",
      href: "/certificados",
      icon: <QrCode className="h-5 w-5 text-cyan-300" />,
    },
  ];

  const recentActivity = [
    "Actualización del módulo de colaboradores.",
    "Registro de asistencias procesado correctamente.",
    "Certificados disponibles para validación mediante QR.",
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#071633] via-[#0B1B3A] to-[#071633] text-white">
      <div className="flex">
        <aside className="hidden min-h-screen w-72 flex-col border-r border-blue-900/50 bg-[#08152F]/90 px-6 py-6 md:flex">
          <div className="mb-10">
            <h1 className="text-2xl font-extrabold tracking-wide">Loomsite</h1>
            <p className="text-sm text-slate-400">Sistema RR.HH.</p>
          </div>

          <nav className="space-y-3">
            <Link
              href="/"
              className="block rounded-xl bg-gradient-to-r from-blue-600 to-cyan-400 px-4 py-3 font-semibold shadow-lg shadow-blue-900/30"
            >
              <div className="flex items-center gap-3">
                <LayoutDashboard className="h-5 w-5" />
                Dashboard
              </div>
            </Link>

            <Link
              href="/usuarios"
              className="block rounded-xl px-4 py-3 text-slate-300 transition hover:bg-blue-900/40 hover:text-white"
            >
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5" />
                Colaboradores
              </div>
            </Link>

            <Link
              href="/asistencia"
              className="block rounded-xl px-4 py-3 text-slate-300 transition hover:bg-blue-900/40 hover:text-white"
            >
              <div className="flex items-center gap-3">
                <Clock3 className="h-5 w-5" />
                Asistencia
              </div>
            </Link>

            <Link
              href="/certificados"
              className="block rounded-xl px-4 py-3 text-slate-300 transition hover:bg-blue-900/40 hover:text-white"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5" />
                Certificados
              </div>
            </Link>
          </nav>

          <div className="mt-auto rounded-2xl border border-blue-800/50 bg-[#0B1B3A] p-4">
            <p className="text-sm text-slate-400">Sesión activa</p>
            <p className="font-semibold">Administrador RR.HH.</p>
            <p className="mt-2 text-xs text-slate-500">
              Sistema interno Loomsite
            </p>
          </div>
        </aside>

        <section className="flex-1 px-8 py-8">
          <header className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="rounded-full border border-blue-500/50 bg-blue-500/10 px-4 py-1 text-sm font-semibold text-blue-300">
                Panel administrativo
              </span>

              <h2 className="mt-5 text-5xl font-extrabold leading-tight">
                Panel de control
                <span className="block text-blue-400">Recursos Humanos</span>
              </h2>

              <p className="mt-4 max-w-2xl text-slate-400">
                Monitorea colaboradores, asistencias y certificados digitales.
              </p>
            </div>

            <Link
              href="/asistencia"
              className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-400 px-6 py-3 text-center font-bold tracking-wide shadow-lg shadow-blue-900/40 transition hover:scale-[1.02]"
            >
              REGISTRAR ASISTENCIA
            </Link>
          </header>

          <div className="grid gap-6 md:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.title}
                className="rounded-2xl border border-blue-800/50 bg-[#0B1B3A]/90 p-6 shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:border-cyan-400/60"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15">
                    {stat.icon}
                  </div>

                  <span className="rounded-full bg-blue-500/15 px-3 py-1 text-xs font-semibold text-blue-300">
                    {stat.status}
                  </span>
                </div>

                <p className="text-sm text-slate-400">{stat.title}</p>
                <h3 className="mt-2 text-4xl font-extrabold">{stat.value}</h3>
                <p className="mt-2 text-sm text-slate-500">{stat.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
            <section className="rounded-2xl border border-blue-800/50 bg-[#0B1B3A]/90 p-7 shadow-xl shadow-black/20">
              <div className="mb-6">
                <h3 className="text-2xl font-bold">Actividad reciente</h3>
                <p className="text-sm text-slate-400">
                  Últimos movimientos registrados en el sistema.
                </p>
              </div>

              <div className="space-y-4">
                {recentActivity.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 rounded-xl border border-blue-800/40 bg-[#071633]/70 p-4"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15">
                      <CheckCircle2 className="h-5 w-5 text-cyan-300" />
                    </div>

                    <p className="text-sm text-slate-300">{item}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-blue-800/50 bg-[#0B1B3A]/90 p-7 shadow-xl shadow-black/20">
              <div className="mb-6">
                <h3 className="text-2xl font-bold">Acciones rápidas</h3>
                <p className="text-sm text-slate-400">
                  Operaciones principales del sistema.
                </p>
              </div>

              <div className="space-y-4">
                {quickActions.map((action) => (
                  <Link
                    key={action.title}
                    href={action.href}
                    className="group flex items-center gap-4 rounded-xl border border-blue-800/40 bg-[#071633]/70 p-4 transition hover:border-cyan-400/70 hover:bg-blue-900/30"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15">
                      {action.icon}
                    </div>

                    <div>
                      <h4 className="font-bold group-hover:text-cyan-300">
                        {action.title}
                      </h4>
                      <p className="text-sm text-slate-400">
                        {action.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}