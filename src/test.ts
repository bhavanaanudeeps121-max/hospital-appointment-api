import {
  createPatient,
  getPatient,
  searchPatients,
  updatePatientPhone,
  deletePatient,
} from './patients';
import {
  createDoctor,
  getDoctor,
  listDoctorsBySpecialty,
  deleteDoctor,
} from './doctors';
import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment,
} from './appointments';
import { prisma } from './lib/prisma';

async function main() {
  const doctor = await createDoctor({
    fullName: 'Dr. Test Doctor',
    specialty: 'Dermatology',
    phoneNumber: '9333333333',
  });
  console.log('Created doctor:', doctor);

  const fetchedDoctor = await getDoctor(doctor.id);
  console.log('Fetched doctor:', fetchedDoctor);

  const derms = await listDoctorsBySpecialty('Dermatology');
  console.log('Doctors by specialty:', derms);

  const patient = await createPatient({
    fullName: 'Test Patient',
    dateOfBirth: new Date('1995-01-01'),
    phoneNumber: '9444444444',
    email: 'test@example.com',
  });
  console.log('Created patient:', patient);

  const fetchedPatient = await getPatient(patient.id);
  console.log('Fetched patient:', fetchedPatient);

  const searchResults = await searchPatients('Test');
  console.log('Search results:', searchResults);

  const updatedPatient = await updatePatientPhone(patient.id, '9555555555');
  console.log('Updated patient phone:', updatedPatient);

  const appointment = await bookAppointment({
    patientId: patient.id,
    doctorId: doctor.id,
    appointmentDate: new Date('2026-10-01'),
  });
  console.log('Booked appointment:', appointment);

  const fullAppointment = await getAppointmentFull(appointment.id);
  console.log('Full appointment:', fullAppointment);

  const upcoming = await getDoctorUpcomingAppointments(doctor.id);
  console.log('Upcoming appointments for doctor:', upcoming);

  const statusUpdated = await setAppointmentStatus(appointment.id, 'completed');
  console.log('Status updated:', statusUpdated);

  const cancelResult = await cancelAllPatientAppointments(patient.id);
  console.log('Cancel all result:', cancelResult);

  await deleteAppointment(appointment.id);
  console.log('Appointment deleted.');

  await deletePatient(patient.id);
  console.log('Patient deleted.');

  await deleteDoctor(doctor.id);
  console.log('Doctor deleted.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
