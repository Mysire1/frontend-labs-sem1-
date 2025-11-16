export interface Participant {
  id: string;
  name: string;
  dateOfBirth: string;
  email: string;
  phoneNumber: string;
}

export interface Winner extends Participant {
  winnerId?: string;
}

export interface FormData {
  name: string;
  dateOfBirth: string;
  email: string;
  phoneNumber: string;
}

export interface FormErrors {
  name?: string;
  dateOfBirth?: string;
  email?: string;
  phoneNumber?: string;
}
