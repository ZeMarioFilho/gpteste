import { useEffect, useSyncExternalStore } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ensureStudentFn } from "@/lib/quiz.functions";

const KEY = "gpt-quiz-aluno";
let current: string | null = null;
let started = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function setStudentId(id: string | null) {
  current = id;
  if (id) localStorage.setItem(KEY, id);
  else localStorage.removeItem(KEY);
  if (!id) started = false;
  emit();
}

/** Identificador do aluno neste navegador (anônimo até o cadastro). */
export function useQuizStudent() {
  const ensure = useServerFn(ensureStudentFn);
  const id = useSyncExternalStore(
    (l) => { listeners.add(l); return () => listeners.delete(l); },
    () => current,
    () => null,
  );
  useEffect(() => {
    if (current || started) return;
    started = true;
    ensure({ data: { id: localStorage.getItem(KEY) } })
      .then((s) => setStudentId(s.id))
      .catch(() => { started = false; });
  }, [ensure, id]);
  return id;
}
