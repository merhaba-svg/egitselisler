import { useEffect, useRef, type RefObject } from 'react';
import { studentCrmClient } from '../../services/studentCrmClient';
import { mountBNOForm, type InterviewHandle, type InterviewRecord } from './bno-form.js';
import Logo from '../Logo';
import './bno-form.css';

export default function StudentInitialInterview({
  studentId, studentName, instanceRef
}: {
  studentId: string;
  studentName: string;
  instanceRef: RefObject<InterviewHandle | null>;
}) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!host.current || !studentCrmClient) return;
    const client = studentCrmClient;
    const handle = mountBNOForm(host.current, {
      studentId,
      studentName,
      adapter: {
        async load(id) {
          const { data, error } = await client.rpc('crm_initial_interview_load', { p_student_id: id });
          if (error) throw error;
          return data as { data: InterviewRecord | null; version: string | null };
        },
        async save(id, data, expectedVersion) {
          const { data: saved, error } = await client.rpc('crm_initial_interview_save', {
            p_student_id: id, p_data: data, p_expected_version: expectedVersion
          });
          if (error) throw error;
          return saved as { version: string };
        }
      }
    });
    instanceRef.current = handle;
    const warn = 'İlk görüşme dosyasında kaydedilmemiş değişiklikler var. Çıkmak istiyor musunuz?';
    let lastHash = window.location.hash;
    let approvedLink = false;
    // Intercept route links before HashRouter handles them.
    const onLink = (event: MouseEvent) => {
      const link = (event.target as Element)?.closest('a[href]');
      if (link && handle.hasUnsavedChanges()) {
        if (!window.confirm(warn)) {
          event.preventDefault();
          event.stopImmediatePropagation();
        } else {
          approvedLink = true;
        }
      }
    };
    const onHistory = () => {
      if (window.location.hash === lastHash) return;
      if (handle.hasUnsavedChanges() && !approvedLink && !window.confirm(warn)) {
        window.history.replaceState(window.history.state, '', lastHash || '#/crm');
        return;
      }
      approvedLink = false;
      lastHash = window.location.hash;
    };
    document.addEventListener('click', onLink, true);
    window.addEventListener('popstate', onHistory, true);
    window.addEventListener('hashchange', onHistory, true);
    return () => {
      document.removeEventListener('click', onLink, true);
      window.removeEventListener('popstate', onHistory, true);
      window.removeEventListener('hashchange', onHistory, true);
      if (instanceRef.current === handle) instanceRef.current = null;
      handle.unmount();
    };
  }, [studentId, studentName, instanceRef]);

  return <div className="space-y-4">
    <Logo />
    <div ref={host} />
  </div>;
}
