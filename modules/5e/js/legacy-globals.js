/* Declares the globals app.js and quiz.js use, built from the shared content bundle (content/5e/bundle.js).
   Must load after legacy-from-content.js and before quiz.js and app.js. */
const __KN5E = KN.legacy5e.fromContent(window.KN_CONTENT);
const SUBJECTS = __KN5E.SUBJECTS, COMPETENCIES_REF = __KN5E.COMPETENCIES_REF, DAYS_PLAN = __KN5E.DAYS_PLAN, RAW_EXERCISES = __KN5E.RAW_EXERCISES;
const KN_SKILL_OF = __KN5E.SKILL_OF, KN_ACT = __KN5E.ACT;
