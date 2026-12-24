export const BNO_CAREER_SERVICE = 'BNO Kariyer Programı';

export const SERVICE_OPTIONS = [
  'FIXOKU İlkokul',
  'FIXOKU Ortaokul',
  'FIXOKU Lise',
  'Paragraf Eğitimi',
  BNO_CAREER_SERVICE,
] as const;

export type StudentRecord = {
  id: string;
  first_name: string;
  last_name: string;
  grade: string;
  phone: string;
  email: string;
  parent_first_name: string;
  parent_last_name: string;
  parent_phone: string;
  parent_email: string;
  services: string[];
  created_at: string;
};

export type StudentNote = {
  id: string;
  student_id: string;
  content: string;
  created_at: string;
};

export type StudentLesson = {
  id: string;
  student_id: string;
  lesson_date: string;
  lesson_time: string;
  title: string;
  status: 'Planlandı' | 'Tamamlandı' | 'Gelmedi' | 'Ertelendi';
  postponed_to: string | null;
  created_at: string;
};

export type StudentCharge = {
  id: string;
  student_id: string;
  description: string;
  amount: number;
  charge_date: string;
  created_at: string;
};

export type StudentPayment = {
  id: string;
  student_id: string;
  amount: number;
  payment_method: string;
  payment_date: string;
  created_at: string;
};

export type CrmService = {
  id: string;
  name: string;
  description: string;
  price: number;
  created_at: string;
};

export type StudentCareerTest = {
  id: string;
  student_id: string;
  answers: Record<string, number>;
  report: {
    topType: number;
    secondType: number;
    learningStyle: string;
    details: {
      name: string;
      careers: string[];
      [key: string]: unknown;
    };
    [key: string]: unknown;
  };
  created_at: string;
};

export type PublicCareerTest = {
  id: string;
  student_name: string;
  parent_phone: string;
  student_email: string;
  class_level: string;
  school_name: string;
  answers: Record<string, number>;
  report: StudentCareerTest['report'];
  created_at: string;
};

export type StudentForm = Omit<StudentRecord, 'id' | 'created_at'>;

export const emptyStudentForm = (): StudentForm => ({
  first_name: '',
  last_name: '',
  grade: '',
  phone: '',
  email: '',
  parent_first_name: '',
  parent_last_name: '',
  parent_phone: '',
  parent_email: '',
  services: [],
});
