import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { courses, getCourseLessons } from "../data/catalog";

type QuizResult = { score: number; total: number; passed: boolean; completedAt: string };
type ToastMessage = { id: number; message: string; tone: "success" | "info" };

export type DemoState = {
  theme: "light" | "dark";
  enrolledCourseIds: string[];
  completedLessons: Record<string, string[]>;
  bookmarks: string[];
  quizResults: Record<string, QuizResult>;
  activePathId: string;
  notes: Record<string, string>;
  profile: { name: string; email: string; avatar: string };
  preferences: {
    language: string;
    weeklyDigest: boolean;
    courseReminders: boolean;
    lessonReminder: boolean;
    weeklyGoal: number;
  };
  assignmentSubmissions: Record<string, { text: string; fileName: string; submittedAt: string }>;
  recentlyViewed: string[];
};

type AppContextValue = DemoState & {
  toasts: ToastMessage[];
  setTheme: (theme: DemoState["theme"]) => void;
  enroll: (courseId: string) => void;
  unenroll: (courseId: string) => void;
  toggleBookmark: (courseId: string) => void;
  toggleLesson: (courseId: string, lessonId: string) => void;
  setQuizResult: (quizId: string, score: number, total: number) => void;
  setActivePath: (pathId: string) => void;
  saveNote: (lessonId: string, note: string) => void;
  updateProfile: (field: keyof DemoState["profile"], value: string) => void;
  updatePreference: <K extends keyof DemoState["preferences"]>(field: K, value: DemoState["preferences"][K]) => void;
  submitAssignment: (assignmentId: string, text: string, fileName: string) => void;
  recordCourseView: (courseId: string) => void;
  notify: (message: string, tone?: ToastMessage["tone"]) => void;
  resetDemo: () => void;
};

const STORAGE_KEY = "edunova-demo-v1";

const createDefaultState = (): DemoState => {
  const completedLessons: Record<string, string[]> = {};
  const firstCourse = courses[0];
  const completedCourse = courses[2];
  const activeCourse = courses[4];
  if (firstCourse) completedLessons[firstCourse.id] = getCourseLessons(firstCourse).slice(0, 4).map((lesson) => lesson.id);
  if (completedCourse) completedLessons[completedCourse.id] = getCourseLessons(completedCourse).map((lesson) => lesson.id);
  if (activeCourse) completedLessons[activeCourse.id] = getCourseLessons(activeCourse).slice(0, 2).map((lesson) => lesson.id);

  return {
    theme: "light",
    enrolledCourseIds: ["course-1", "course-3", "course-5"],
    completedLessons,
    bookmarks: ["course-2", "course-6", "course-10"],
    quizResults: {},
    activePathId: "frontend",
    notes: {},
    profile: {
      name: "Alex Morgan",
      email: "alex.morgan@example.com",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=180&q=85",
    },
    preferences: { language: "English", weeklyDigest: true, courseReminders: true, lessonReminder: false, weeklyGoal: 5 },
    assignmentSubmissions: {},
    recentlyViewed: ["course-10", "course-6", "course-2"],
  };
};

const readStoredState = (): DemoState => {
  const defaults = createDefaultState();
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaults;
    const parsed = JSON.parse(stored) as Partial<DemoState>;
    return {
      ...defaults,
      ...parsed,
      profile: { ...defaults.profile, ...parsed.profile },
      preferences: { ...defaults.preferences, ...parsed.preferences },
    };
  } catch {
    return defaults;
  }
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(readStoredState);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Browser storage can be unavailable in private or restricted contexts.
    }
  }, [state]);

  const notify = useCallback((message: string, tone: ToastMessage["tone"] = "success") => {
    const id = Date.now() + Math.random();
    setToasts((current) => [...current, { id, message, tone }]);
    window.setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 3400);
  }, []);

  const setTheme = useCallback((theme: DemoState["theme"]) => {
    setState((current) => ({ ...current, theme }));
  }, []);

  const enroll = useCallback((courseId: string) => {
    setState((current) => ({
      ...current,
      enrolledCourseIds: current.enrolledCourseIds.includes(courseId)
        ? current.enrolledCourseIds
        : [...current.enrolledCourseIds, courseId],
    }));
  }, []);

  const unenroll = useCallback((courseId: string) => {
    setState((current) => ({
      ...current,
      enrolledCourseIds: current.enrolledCourseIds.filter((id) => id !== courseId),
    }));
  }, []);

  const toggleBookmark = useCallback((courseId: string) => {
    setState((current) => ({
      ...current,
      bookmarks: current.bookmarks.includes(courseId)
        ? current.bookmarks.filter((id) => id !== courseId)
        : [...current.bookmarks, courseId],
    }));
  }, []);

  const toggleLesson = useCallback((courseId: string, lessonId: string) => {
    setState((current) => {
      const completed = current.completedLessons[courseId] ?? [];
      const next = completed.includes(lessonId)
        ? completed.filter((id) => id !== lessonId)
        : [...completed, lessonId];
      return { ...current, completedLessons: { ...current.completedLessons, [courseId]: next } };
    });
  }, []);

  const setQuizResult = useCallback((quizId: string, score: number, total: number) => {
    setState((current) => ({
      ...current,
      quizResults: {
        ...current.quizResults,
        [quizId]: { score, total, passed: total > 0 && score / total >= 0.7, completedAt: new Date().toISOString() },
      },
    }));
  }, []);

  const setActivePath = useCallback((pathId: string) => {
    setState((current) => ({ ...current, activePathId: pathId }));
  }, []);

  const saveNote = useCallback((lessonId: string, note: string) => {
    setState((current) => ({ ...current, notes: { ...current.notes, [lessonId]: note } }));
  }, []);

  const updateProfile = useCallback((field: keyof DemoState["profile"], value: string) => {
    setState((current) => ({ ...current, profile: { ...current.profile, [field]: value } }));
  }, []);

  const updatePreference = useCallback(<K extends keyof DemoState["preferences"]>(field: K, value: DemoState["preferences"][K]) => {
    setState((current) => ({ ...current, preferences: { ...current.preferences, [field]: value } }));
  }, []);

  const submitAssignment = useCallback((assignmentId: string, text: string, fileName: string) => {
    setState((current) => ({
      ...current,
      assignmentSubmissions: {
        ...current.assignmentSubmissions,
        [assignmentId]: { text, fileName, submittedAt: new Date().toISOString() },
      },
    }));
  }, []);

  const recordCourseView = useCallback((courseId: string) => {
    setState((current) => ({
      ...current,
      recentlyViewed: [courseId, ...current.recentlyViewed.filter((id) => id !== courseId)].slice(0, 6),
    }));
  }, []);

  const resetDemo = useCallback(() => {
    setState(createDefaultState());
    setToasts([]);
    notify("Demo progress has been reset on this device.", "info");
  }, [notify]);

  const value = useMemo<AppContextValue>(() => ({
    ...state,
    toasts,
    setTheme,
    enroll,
    unenroll,
    toggleBookmark,
    toggleLesson,
    setQuizResult,
    setActivePath,
    saveNote,
    updateProfile,
    updatePreference,
    submitAssignment,
    recordCourseView,
    notify,
    resetDemo,
  }), [state, toasts, setTheme, enroll, unenroll, toggleBookmark, toggleLesson, setQuizResult, setActivePath, saveNote, updateProfile, updatePreference, submitAssignment, recordCourseView, notify, resetDemo]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
};
