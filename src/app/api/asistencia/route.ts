import { prisma } from "../../../lib/prisma";

export async function GET() {
  const asistencias = await prisma.asistencia.findMany({
    include: {
      usuario: true,
    },
    orderBy: {
      fecha: "desc",
    },
  });

  return Response.json(asistencias);
}

function validarAsistencia(body: any) {
  if (!body.usuarioId || !body.fecha || !body.estado) {
    return "Colaborador, fecha y estado son obligatorios.";
  }

  return null;
}

function convertirFecha(fecha: string) {
  const [anio, mes, dia] = fecha.split("-").map(Number);
  return new Date(anio, mes - 1, dia);
}

function convertirFechaHora(fecha: string, hora?: string) {
  if (!hora) return null;

  const [anio, mes, dia] = fecha.split("-").map(Number);
  const [horas, minutos] = hora.split(":").map(Number);

  return new Date(anio, mes - 1, dia, horas, minutos);
}

export async function POST(req: Request) {
  const body = await req.json();

  const error = validarAsistencia(body);

  if (error) {
    return Response.json({ error }, { status: 400 });
  }

  const asistencia = await prisma.asistencia.create({
    data: {
      usuarioId: Number(body.usuarioId),
      fecha: convertirFecha(body.fecha),
      entrada: convertirFechaHora(body.fecha, body.entrada),
      salida: convertirFechaHora(body.fecha, body.salida),
      estado: body.estado,
      observacion: body.observacion || "",
    },
  });

  return Response.json(asistencia);
}

export async function PUT(req: Request) {
  const body = await req.json();

  const error = validarAsistencia(body);

  if (error) {
    return Response.json({ error }, { status: 400 });
  }

  const asistencia = await prisma.asistencia.update({
    where: {
      id: Number(body.id),
    },
    data: {
      usuarioId: Number(body.usuarioId),
      fecha: convertirFecha(body.fecha),
      entrada: convertirFechaHora(body.fecha, body.entrada),
      salida: convertirFechaHora(body.fecha, body.salida),
      estado: body.estado,
      observacion: body.observacion || "",
    },
  });

  return Response.json(asistencia);
}

export async function DELETE(req: Request) {
  const body = await req.json();

  const asistencia = await prisma.asistencia.delete({
    where: {
      id: Number(body.id),
    },
  });

  return Response.json(asistencia);
}