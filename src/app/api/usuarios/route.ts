import { prisma } from "../../../lib/prisma";

export async function GET() {
  const usuarios = await prisma.usuario.findMany({
    orderBy: {
      id: "desc",
    },
  });

  return Response.json(usuarios);
}

function convertirFecha(fecha: string) {
  const [anio, mes, dia] = fecha.split("-").map(Number);
  return new Date(anio, mes - 1, dia);
}

export async function POST(req: Request) {
  const body = await req.json();

  const usuario = await prisma.usuario.create({
    data: {
      nombre: body.nombre,
      dni: body.dni,
      correo: body.correo,
      puesto: body.puesto,
      fechaInicio: convertirFecha(body.fechaInicio),
      fechaFin: convertirFecha(body.fechaFin),
    },
  });

  return Response.json(usuario);
}

export async function PUT(req: Request) {
  const body = await req.json();

  const usuario = await prisma.usuario.update({
    where: {
      id: Number(body.id),
    },
    data: {
      nombre: body.nombre,
      dni: body.dni,
      correo: body.correo,
      puesto: body.puesto,
      fechaInicio: convertirFecha(body.fechaInicio),
      fechaFin: convertirFecha(body.fechaFin),
    },
  });

  return Response.json(usuario);
}

export async function DELETE(req: Request) {
  const body = await req.json();

  await prisma.asistencia.deleteMany({
    where: {
      usuarioId: Number(body.id),
    },
  });

  await prisma.usuario.delete({
    where: {
      id: Number(body.id),
    },
  });

  return Response.json({ mensaje: "Usuario eliminado correctamente" });
}