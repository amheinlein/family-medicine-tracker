export interface Medication {
  id: string;
  name: string;
   
  recurring: boolean;            // if true -> show in "Available Soon"
  maxQuantity?: number;          // capacity when "filled" (e.g., 30 pills)
  quantityRemaining?: number;    // current remaining; "Filled" sets back to maxQuantity

  // relationships
  familyMemberId: string;        // who takes it
  doctorId?: string;             // prescribing doctor (often same as member primary doctor)
  pharmacyId?: string;           // where it’s filled

  // metadata
  startDate: string;             // keep ISO string
}
