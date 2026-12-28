export type ReviewRating = "again" | "hard" | "good" | "easy";
export type ReviewRecord = {
  intervalDays: number;
  ease: number;
  repetitions: number;
  dueAt: number;
  lastReviewedAt: number;
  lastRating: ReviewRating;
};
export type StudySession = {
  date: string;
  minutes: number;
  skill: string;
};
export type SkillName = "vocabulary" | "listening" | "speaking" | "reading" | "writing" | "grammar";
export type LearnerProgress = {
  learned: string[];
  saved: string[];
  xp: number;
  reviews: Record<string, ReviewRecord>;
  planId: string;
  trackId: string;
  studySessions: StudySession[];
  skillScores: Record<SkillName, number>;
  completedLessons: string[];
  storyProgress: Record<string, number>;
  preferredLanguage: "en" | "ar";
  speechRate: number;
};

export const STORAGE_KEY = "hanzi-companion-progress-v2";

export const emptyProgress: LearnerProgress = {
  learned: [],
  saved: [],
  xp: 0,
  reviews: {},
  planId: "1-year",
  trackId: "hsk3",
  studySessions: [],
  skillScores: {
    vocabulary: 8,
    listening: 5,
    speaking: 4,
    reading: 8,
    writing: 3,
    grammar: 5
  },
  completedLessons: [],
  storyProgress: {},
  preferredLanguage: "en",
  speechRate: 0.82
};

export function scheduleReview(
  previous: ReviewRecord | undefined,
  rating: ReviewRating,
  now = Date.now()
): ReviewRecord {
  const oldEase = previous?.ease ?? 2.5;
  const oldRepetitions = previous?.repetitions ?? 0;
  const oldInterval = previous?.intervalDays ?? 0;
  let ease = oldEase;
  let repetitions = oldRepetitions;
  let intervalDays = 1;

  if (rating === "again") {
    repetitions = 0;
    intervalDays = 10 / (24 * 60);
    ease = Math.max(1.3, oldEase - 0.2);
  } else if (rating === "hard") {
    repetitions += 1;
    intervalDays = Math.max(1, oldInterval * 1.2 || 1);
    ease = Math.max(1.3, oldEase - 0.15);
  } else if (rating === "good") {
    repetitions += 1;
    intervalDays = oldRepetitions === 0 ? 1 : oldRepetitions === 1 ? 3 : Math.max(1, oldInterval * oldEase);
  } else {
    repetitions += 1;
    intervalDays = Math.max(3, oldInterval * oldEase * 1.3 || 3);
    ease = Math.min(3.2, oldEase + 0.15);
  }

  return {
    intervalDays,
    ease,
    repetitions,
    dueAt: now + intervalDays * 24 * 60 * 60 * 1000,
    lastReviewedAt: now,
    lastRating: rating
  };
}

export function getLocalDateKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

export function getStreak(sessions: StudySession[], today = new Date()): number {
  const days = new Set(sessions.map((session) => session.date));
  let cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!days.has(getLocalDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  let streak = 0;
  while (days.has(getLocalDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function minutesStudiedThisWeek(sessions: StudySession[], today = new Date()): number {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  start.setDate(start.getDate() - 6);
  const startKey = getLocalDateKey(start);
  const todayKey = getLocalDateKey(today);
  return sessions
    .filter((session) => session.date >= startKey && session.date <= todayKey)
    .reduce((total, session) => total + session.minutes, 0);
}
