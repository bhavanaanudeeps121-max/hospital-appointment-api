import { prisma } from './lib/prisma';
import { Appointment, Prisma } from '@prisma/client';

type AppointmentFull = Prisma.AppointmentGetPayload<{
  include: { Patient: true; Doctor: true };
}>;

export async function bookAppointment(data: {
  patientId: number;
  doctorId: number;
  appointmentDate: Date;
}): Promise<AppointmentFull> {
  return prisma.appointment.create({
    data: {
      appointmentDate: data.appointmentDate,
      Patient: { connect: { id: data.patientId } },
      Doctor: { connect: { id: data.doctorId } },
    },
    include: { Patient: true, Doctor: true },
  });
}

export async function getAppointmentFull(
  id: number
): Promise<AppointmentFull | null> {
  return prisma.appointment.findUnique({
    where: { id },
    include: { Patient: true, Doctor: true },
  });
}

export async function getDoctorUpcomingAppointments(
  doctorId: number
): Promise<Appointment[]> {
  return prisma.appointment.findMany({
    where: {
      doctorId,
      appointmentDate: { gte: new Date() },
    },
    orderBy: { appointmentDate: 'asc' },
  });
}

export async function setAppointmentStatus(
  id: number,
  status: string
): Promise<Appointment> {
  return prisma.appointment.update({
    where: { id },
    data: { status },
  });
}

export async function cancelAllPatientAppointments(
  patientId: number
): Promise<Prisma.BatchPayload> {
  return prisma.appointment.updateMany({
    where: { patientId },
    data: { status: 'cancelled' },
  });
}

export async function deleteAppointment(id: number): Promise<Appointment> {
  return prisma.appointment.delete({ where: { id } });
}
