
export const mockPatients = [
  { id: 1, fullName: 'Abebe Kebede', age: 34, gender: 'Male', phone: '0911223344', bloodType: 'O+' },
  { id: 2, fullName: 'Sara Tesfaye', age: 27, gender: 'Female', phone: '0922334455', bloodType: 'A+' },
  { id: 3, fullName: 'Yonas Alemu', age: 45, gender: 'Male', phone: '0933445566', bloodType: 'B+' },
]

export const mockAppointments = [
  { id: 1, patientName: 'Abebe Kebede', doctorName: 'Dr. Meron', date: '2026-08-05', status: 'Scheduled' },
  { id: 2, patientName: 'Sara Tesfaye', doctorName: 'Dr. Kaleb', date: '2026-08-06', status: 'Completed' },
]
export const mockDoctors = [
  { id: 1, fullName: 'Dr. Meron Tadesse', specialty: 'Cardiology', phone: '0911000111' },
  { id: 2, fullName: 'Dr. Kaleb Girma', specialty: 'Pediatrics', phone: '0922000222' },
]