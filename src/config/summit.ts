/**
 * The summit's four qualifying questions, and how the answers set the lead tier.
 * Used by the form (to show the choices) and by /api/summit (to check them and work out the tier),
 * so the wording only lives here.
 */

export const summitQuestions = [
  {
    key: "role",
    label: "Which best describes you?",
    options: ["Business owner or founder", "Co-founder or partner", "Manager or executive", "Planning to start a business"],
    points: [2, 2, 1, 0],
  },
  {
    key: "team",
    label: "How big is your team?",
    options: ["Just me", "2 to 10 people", "11 to 50 people", "More than 50"],
    points: [0, 1, 2, 3],
  },
  {
    key: "revenue",
    label: "Roughly, your yearly revenue",
    options: ["Under ₦10m", "₦10m to ₦50m", "₦50m to ₦250m", "Over ₦250m", "Prefer not to say"],
    points: [0, 1, 2, 3, 0],
  },
  {
    key: "goal",
    label: "What do you most want from the summit?",
    options: [
      "A business that depends less on me",
      "A clear strategy for 2027",
      "Systems and structure",
      "Growing sales and revenue",
    ],
    points: [0, 0, 0, 0],
  },
] as const;

export type SummitQuestionKey = (typeof summitQuestions)[number]["key"];
export type SummitAnswers = Partial<Record<SummitQuestionKey, string>>;

/**
 * HOT: established businesses (for example an owner with 11 to 50 staff and ₦50m+ revenue).
 * WARM: running businesses that are growing. NURTURE: very early or just starting.
 */
export function summitTier(answers: Record<SummitQuestionKey, string>): "HOT" | "WARM" | "NURTURE" {
  let score = 0;
  for (const q of summitQuestions) {
    const i = (q.options as readonly string[]).indexOf(answers[q.key]);
    if (i >= 0) score += q.points[i];
  }
  if (score >= 6) return "HOT";
  if (score >= 3) return "WARM";
  return "NURTURE";
}
