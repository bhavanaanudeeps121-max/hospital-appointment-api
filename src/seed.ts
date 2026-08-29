import { prisma } from './lib/prisma';

async function main() {
  const doctor1 = await prisma.doctor.create({
    data: { fullName: 'Dr. Asha Rao', specialty: 'Cardiology', phoneNumber: '9000000001' },
  });
  const doctor2 = await prisma.doctor.create({
    data: { fullName: 'Dr. Vikram Shah', specialty: 'Orthopedics', phoneNumber: '9000000002' },
  });

  const patient1 = await prisma.patient.create({
    data: {
      fullName: 'Ravi Kumar',
      dateOfBirth: new Date('1990-05-12'),
      phoneNumber: '9111111111',
      email: 'ravi@example.com',
    },
  });
  const patient2 = await prisma.patient.create({
    data: {
      fullName: 'Priya Nair',
      dateOfBirth: new Date('1988-11-02'),
      phoneNumber: '9222222222',
      email: 'priya@example.com',
    },
  });

  await prisma.appointment.create({
    data: {
      appointmentDate: new Date('2026-09-15'),
      Patient: { connect: { id: patient1.id } },
      Doctor: { connect: { id: doctor1.id } },
    },
  });

  await prisma.appointment.create({
    data: {
      appointmentDate: new Date('2026-09-20'),
      Patient: { connect: { id: patient2.id } },
      Doctor: { connect: { id: doctor2.id } },
    },
  });

  console.log('Seed complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
