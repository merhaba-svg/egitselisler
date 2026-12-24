export type InterviewRecord = {
  schemaVersion: 1;
  fields: Record<string, string>;
  careerValues: string[];
};

export type InterviewHandle = {
  hasUnsavedChanges(): boolean;
  unmount(): void;
};

export function mountBNOForm(
  host: HTMLElement,
  options: {
    studentId: string;
    studentName: string;
    adapter: {
      load(studentId: string): Promise<{ data: InterviewRecord | null; version: string | null }>;
      save(studentId: string, data: InterviewRecord, expectedVersion: string | null): Promise<{ version: string }>;
    };
  }
): InterviewHandle;
