import { prisma } from './lib/prisma';
import { Patient } from '@prisma/client';

export async function createPatient(data: {
  fullName: string;
  dateOfBirth: Date;
  phoneNumber?: string;
  email?: string;
}): Promise<Patient> {
  return prisma.patient.create({ data });
}

export async function getPatient(id: number): Promise<Patient | null> {
  return prisma.patient.findUnique({ where: { id } });
}

export async function searchPatients(nameQuery: string): Promise<Patient[]> {
  return prisma.patient.findMany({
    where: { fullName: { contains: nameQuery, mode: 'insensitive' } },
  });
}

export async function updatePatientPhone(
  id: number,
  phoneNumber: string
): Promise<Patient> {
  return prisma.patient.update({
    where: { id },
    data: { phoneNumber },
  });
}

export async function deletePatient(id: number): Promise<Patient> {
  return prisma.patient.delete({ where: { id } });
}
