// Authoring helper shared by library courses. It only fills the fixed fields every library lesson carries, so module files stay readable.
// Fields: id, title, duration, kind ('lesson' | 'checkpoint' | 'project'), practice, explanation, example, question, options, correctAnswer, answerExplanation, hint.
export function moduleLessons(moduleId: string, specs: LessonSpec[]): Lesson[] {
  return specs.map(spec => ({
    id: spec.id, version: 1, moduleId, kind: spec.kind || 'lesson', practice: spec.practice, title: spec.title, duration: spec.duration,
    explanation: spec.explanation, example: spec.example, question: spec.question, options: spec.options, correctAnswer: spec.correctAnswer,
    answerExplanation: spec.answerExplanation, hint: spec.hint,
    sourceRefs: Array.isArray(spec.sourceRefs) ? [...spec.sourceRefs] : [], evidence: [],
    ...(spec.experience ? { experience: spec.experience } : {}),
  }))
}
import type { Lesson, LessonExperience, LessonKind } from '../domain.js'

interface LessonSpec extends Omit<Lesson, 'version' | 'moduleId' | 'sourceRefs' | 'evidence' | 'kind'> {
  kind?: LessonKind
  sourceRefs?: string[]
  experience?: LessonExperience
}

