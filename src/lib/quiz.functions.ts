import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const uuid = z.string().uuid();
const filtro = z.object({
  capitulos: z.array(z.number().int().min(1).max(6)).max(6),
  assunto: z.string().max(200).optional(),
  dificuldade: z.enum(["Facil", "Intermediaria", "Dificil"]).optional(),
});
const codigo = z.enum(["A", "B", "C", "D", "E"]);
const S = (extra: z.ZodRawShape = {}) => z.object({ studentId: uuid, ...extra });

export const ensureStudentFn = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ id: uuid.nullable() }).parse(d))
  .handler(async ({ data }) => (await import("./quiz.server")).ensureStudent(data.id));

export const registerStudentFn = createServerFn({ method: "POST" })
  .inputValidator((d) => S({ name: z.string().trim().min(1).max(80), email: z.string().trim().email().max(200), consent: z.boolean() }).parse(d) as { studentId: string; name: string; email: string; consent: boolean })
  .handler(async ({ data }) => (await import("./quiz.server")).registerStudent(data.studentId, data.name, data.email, data.consent));

export const recoverByEmailFn = createServerFn({ method: "POST" })
  .inputValidator((d) => S({ email: z.string().trim().email().max(200) }).parse(d) as { studentId: string; email: string })
  .handler(async ({ data }) => (await import("./quiz.server")).recoverByEmail(data.studentId, data.email));

export const setConsentFn = createServerFn({ method: "POST" })
  .inputValidator((d) => S({ granted: z.boolean() }).parse(d) as { studentId: string; granted: boolean })
  .handler(async ({ data }) => { await (await import("./quiz.server")).setConsent(data.studentId, data.granted); return { ok: true }; });

export const deleteStudentFn = createServerFn({ method: "POST" })
  .inputValidator((d) => S().parse(d) as { studentId: string })
  .handler(async ({ data }) => { await (await import("./quiz.server")).deleteStudent(data.studentId); return { ok: true }; });

export const assuntosFn = createServerFn({ method: "GET" }).handler(async () => (await import("./quiz.server")).assuntos());

export const nextPracticeFn = createServerFn({ method: "POST" })
  .inputValidator((d) => S({ filtro }).parse(d) as { studentId: string; filtro: z.infer<typeof filtro> })
  .handler(async ({ data }) => (await import("./quiz.server")).nextPractice(data.studentId, data.filtro));

export const answerPracticeFn = createServerFn({ method: "POST" })
  .inputValidator((d) => S({ questionId: z.string().max(100), version: z.number().int(), selected: codigo }).parse(d) as { studentId: string; questionId: string; version: number; selected: string })
  .handler(async ({ data }) => (await import("./quiz.server")).answerPractice(data.studentId, data.questionId, data.version, data.selected));

export const startExamFn = createServerFn({ method: "POST" })
  .inputValidator((d) => S({ filtro, total: z.number().int().min(1).max(100) }).parse(d) as { studentId: string; filtro: z.infer<typeof filtro>; total: number })
  .handler(async ({ data }) => (await import("./quiz.server")).startExam(data.studentId, data.filtro, data.total));

export const getExamFn = createServerFn({ method: "POST" })
  .inputValidator((d) => S({ examId: uuid }).parse(d) as { studentId: string; examId: string })
  .handler(async ({ data }) => (await import("./quiz.server")).getExam(data.studentId, data.examId));

export const saveExamAnswerFn = createServerFn({ method: "POST" })
  .inputValidator((d) => S({ examId: uuid, position: z.number().int().min(0), selected: codigo.nullable(), marked: z.boolean() }).parse(d) as { studentId: string; examId: string; position: number; selected: string | null; marked: boolean })
  .handler(async ({ data }) => (await import("./quiz.server")).saveExamAnswer(data.studentId, data.examId, data.position, data.selected, data.marked));

export const finishExamFn = createServerFn({ method: "POST" })
  .inputValidator((d) => S({ examId: uuid }).parse(d) as { studentId: string; examId: string })
  .handler(async ({ data }) => (await import("./quiz.server")).finishExam(data.studentId, data.examId));

export const toggleMarkFn = createServerFn({ method: "POST" })
  .inputValidator((d) => S({ questionId: z.string().max(100), on: z.boolean() }).parse(d) as { studentId: string; questionId: string; on: boolean })
  .handler(async ({ data }) => (await import("./quiz.server")).toggleMark(data.studentId, data.questionId, data.on));

export const listMarksFn = createServerFn({ method: "POST" })
  .inputValidator((d) => S().parse(d) as { studentId: string })
  .handler(async ({ data }) => (await import("./quiz.server")).listMarks(data.studentId));

export const statsFn = createServerFn({ method: "POST" })
  .inputValidator((d) => S().parse(d) as { studentId: string })
  .handler(async ({ data }) => (await import("./quiz.server")).stats(data.studentId));
