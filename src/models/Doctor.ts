export type DoctorType = 'Primary Care' | 'Psychiatrist'; // extend later

export interface Doctor {
  id: string;
  name: string;
  phone?: string;
  patientPortalUrl?: string;
  type: DoctorType;
}
