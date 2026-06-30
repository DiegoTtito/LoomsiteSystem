import { prisma } from "@/lib/prisma";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function VerifyPage({ params }: Props) {
  const { id } = await params;

  const usuario = await prisma.usuario.findUnique({
    where: {
      id: Number(id),
    },
  });

  if (!usuario) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-[#071633] via-[#0B1B3A] to-[#071633] flex items-center justify-center text-white">
        <div className="rounded-2xl border border-red-800/50 bg-[#0B1B3A] p-8 text-center shadow-xl">
          <h1 className="text-3xl font-extrabold text-red-400">
            Certificado no encontrado
          </h1>
          <p className="mt-3 text-slate-400">
            El código QR no corresponde a un certificado registrado.
          </p>
        </div>
      </main>
    );
  }

  const hoy = new Date();
  const fechaFin = new Date(usuario.fechaFin);
  const vigente = fechaFin >= hoy;

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#071633] via-[#0B1B3A] to-[#071633] px-6 py-10 text-white">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <span className="rounded-full border border-blue-500/50 bg-blue-500/10 px-4 py-1 text-sm font-semibold text-blue-300">
            Validación oficial
          </span>

          <h1 className="mt-5 text-5xl font-extrabold">
            Validación de <span className="text-blue-400">Certificado</span>
          </h1>

          <p className="mt-3 text-slate-400">
            Verificación digital de certificado emitido por GRUPO LOOMSITE SOLUCIONES TI S.A.C.S.
          </p>
        </div>

        <section className="rounded-2xl border border-blue-800/50 bg-[#0B1B3A]/90 p-8 shadow-xl shadow-black/30">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">{usuario.nombre}</h2>
              <p className="text-sm text-slate-400">{usuario.puesto}</p>
            </div>

            <span
              className={`rounded-full px-4 py-2 text-sm font-bold ${
                vigente
                  ? "bg-green-500/15 text-green-300"
                  : "bg-red-500/15 text-red-300"
              }`}
            >
              {vigente ? "Certificado válido" : "Certificado vencido"}
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-blue-800/50 bg-[#071633]/70 p-5">
              <p className="text-sm text-slate-400">DNI</p>
              <p className="mt-1 text-lg font-semibold">{usuario.dni}</p>
            </div>

            <div className="rounded-xl border border-blue-800/50 bg-[#071633]/70 p-5">
              <p className="text-sm text-slate-400">Correo</p>
              <p className="mt-1 text-lg font-semibold">{usuario.correo}</p>
            </div>

            <div className="rounded-xl border border-blue-800/50 bg-[#071633]/70 p-5">
              <p className="text-sm text-slate-400">Fecha de inicio</p>
              <p className="mt-1 text-lg font-semibold">
                {new Date(usuario.fechaInicio).toLocaleDateString()}
              </p>
            </div>

            <div className="rounded-xl border border-blue-800/50 bg-[#071633]/70 p-5">
              <p className="text-sm text-slate-400">Fecha de finalización</p>
              <p className="mt-1 text-lg font-semibold">
                {new Date(usuario.fechaFin).toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-blue-800/50 bg-blue-500/10 p-5">
            <p className="text-sm leading-6 text-slate-300">
              La información mostrada corresponde al registro interno de
              <strong className="text-white"> GRUPO LOOMSITE SOLUCIONES TI S.A.C.S.</strong>.
              Este certificado puede ser validado mediante el código QR asociado al colaborador.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}