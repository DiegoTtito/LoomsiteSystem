import { prisma } from "../../../lib/prisma";

export async function GET() {
  const totalColaboradores = await prisma.usuario.count();

  const totalAsistencias = await prisma.asistencia.count();

  const totalCertificados = await prisma.usuario.count();

  return Response.json({
    totalColaboradores,
    totalAsistencias,
    totalCertificados,
  });
}