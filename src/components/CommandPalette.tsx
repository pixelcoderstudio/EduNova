import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUp, BookOpen, Compass, CornerDownLeft, GraduationCap, Map, Newspaper, Search, Sparkles, UserRound, X } from "lucide-react";
import { courses } from "../data/catalog";
import { articles, instructors, learningPaths } from "../data/content";

type PaletteResult = {
  key: string;
  title: string;
  meta: string;
  group: "Courses" | "Instructors" | "Journal" | "Learning paths" | "Quick links";
  to: string;
  image?: string;
  icon: "course" | "instructor" | "article" | "path" | "action";
};

const groupIcons = {
  Courses: BookOpen,
  Instructors: UserRound,
  Journal: Newspaper,
  "Learning paths": Map,
  "Quick links": Compass,
};

const quickLinks: PaletteResult[] = [
  { key: "quick-courses", title: "Explore every course", meta: "Search the full EduNova catalog", group: "Quick links", to: "/courses", icon: "action" },
  { key: "quick-categories", title: "Browse by subject", meta: "Web development, design, data, and more", group: "Quick links", to: "/categories", icon: "action" },
  { key: "quick-dashboard", title: "Open your learning dashboard", meta: "Progress, assignments, and recommendations", group: "Quick links", to: "/dashboard", icon: "action" },
  { key: "quick-paths", title: "Choose a learning path", meta: "A guided route toward a bigger goal", group: "Quick links", to: "/learning-paths", icon: "action" },
  { key: "quick-certs", title: "Visit the certificate center", meta: "Preview and print demo certificates", group: "Quick links", to: "/certificates", icon: "action" },
];

function Highlight({ text, query }: { text: string; query: string }) {
  const needle = query.trim().toLowerCase();
  if (!needle) return <>{text}</>;
  const index = text.toLowerCase().indexOf(needle);
  if (index === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <mark>{text.slice(index, index + needle.length)}</mark>
      {text.slice(index + needle.length)}
    </>
  );
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  const results = useMemo<PaletteResult[]>(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return quickLinks;

    const courseResults: PaletteResult[] = courses
      .filter((course) => {
        const teacher = instructors.find((person) => person.id === course.instructorId)?.name ?? "";
        return `${course.title} ${course.category} ${course.level} ${course.subtitle} ${teacher}`.toLowerCase().includes(needle);
      })
      .slice(0, 5)
      .map((course) => ({
        key: course.id,
        title: course.title,
        meta: `${course.category} / ${course.level} / ${course.duration}`,
        group: "Courses",
        to: `/courses/${course.id}`,
        image: course.image,
        icon: "course",
      }));

    const instructorResults: PaletteResult[] = instructors
      .filter((person) => `${person.name} ${person.role} ${person.category} ${person.expertise.join(" ")}`.toLowerCase().includes(needle))
      .slice(0, 3)
      .map((person) => ({
        key: person.id,
        title: person.name,
        meta: `${person.role} / ${person.category}`,
        group: "Instructors",
        to: `/instructors/${person.id}`,
        image: person.image,
        icon: "instructor",
      }));

    const articleResults: PaletteResult[] = articles
      .filter((article) => `${article.title} ${article.category} ${article.excerpt} ${article.author}`.toLowerCase().includes(needle))
      .slice(0, 3)
      .map((article) => ({
        key: article.id,
        title: article.title,
        meta: `${article.category} / ${article.readTime}`,
        group: "Journal",
        to: "/blog",
        image: article.image,
        icon: "article",
      }));

    const pathResults: PaletteResult[] = learningPaths
      .filter((path) => `${path.title} ${path.role} ${path.level} ${path.description}`.toLowerCase().includes(needle))
      .slice(0, 2)
      .map((path) => ({
        key: path.id,
        title: path.title,
        meta: `${path.level} / ${path.duration}`,
        group: "Learning paths",
        to: "/learning-paths",
        icon: "path",
      }));

    return [...courseResults, ...instructorResults, ...articleResults, ...pathResults];
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    setQuery("");
    setActive(0);
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    const activeElement = document.querySelector(".command-result-active");
    activeElement?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const select = (result: PaletteResult | undefined) => {
    if (!result) return;
    navigate(result.to);
    onClose();
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((current) => (results.length ? (current + 1) % results.length : 0));
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((current) => (results.length ? (current - 1 + results.length) % results.length : 0));
    }
    if (event.key === "Enter") {
      event.preventDefault();
      select(results[active]);
    }
  };

  let lastGroup = "";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="command-backdrop"
          role="presentation"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.section
            className="command-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Search EduNova"
            initial={reducedMotion ? false : { opacity: 0, y: -12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
            onKeyDown={onKeyDown}
          >
            <div className="command-search-row">
              <Search size={19} aria-hidden="true" />
              <label className="sr-only" htmlFor="command-search-input">Search courses, instructors, and the EduNova journal</label>
              <input
                ref={inputRef}
                id="command-search-input"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search courses, instructors, or ideas..."
                autoComplete="off"
                aria-controls="command-results"
                aria-autocomplete="list"
              />
              <button className="command-close" type="button" aria-label="Close search" onClick={onClose}><X size={17} /></button>
            </div>

            <div className="command-results" id="command-results" role="listbox" aria-label="Search results">
              {results.length > 0 ? (
                results.map((result, index) => {
                  const Icon = result.icon === "course" ? BookOpen : groupIcons[result.group];
                  const showGroup = result.group !== lastGroup;
                  lastGroup = result.group;
                  return (
                    <div key={`${result.group}-${result.key}`}>
                      {showGroup && (
                        <div className="command-group-label">
                          <span>{result.group}</span>
                          {query.trim() === "" && <small>Quick links</small>}
                        </div>
                      )}
                      <button
                        type="button"
                        role="option"
                        aria-selected={active === index}
                        className={`command-result ${active === index ? "command-result-active" : ""}`}
                        onMouseEnter={() => setActive(index)}
                        onClick={() => select(result)}
                      >
                        {result.image ? (
                          <img src={result.image} alt="" />
                        ) : (
                          <span className={`command-result-icon command-icon-${result.group.toLowerCase().replace(/ /g, "-")}`}><Icon size={17} /></span>
                        )}
                        <span className="command-result-copy">
                          <strong><Highlight text={result.title} query={query} /></strong>
                          <small><Highlight text={result.meta} query={query} /></small>
                        </span>
                        <span className="command-result-meta">{result.group}</span>
                        <ArrowRight size={15} className="command-result-arrow" />
                      </button>
                    </div>
                  );
                })
              ) : (
                <div className="command-empty">
                  <span><Sparkles size={20} /></span>
                  <strong>No matches for "{query}"</strong>
                  <p>Try a subject, an instructor, or a shorter phrase. You can also browse the full catalog.</p>
                  <button type="button" onClick={() => { navigate("/courses"); onClose(); }}>Explore all courses <ArrowRight size={14} /></button>
                </div>
              )}
            </div>

            <div className="command-footer">
              <span><kbd><ArrowUp size={10} /></kbd><kbd><ArrowDown size={10} /></kbd> to navigate</span>
              <span><kbd><CornerDownLeft size={11} /></kbd> to open</span>
              <span><kbd>esc</kbd> to close</span>
              <span className="command-footer-mark"><GraduationCap size={14} /> EduNova search</span>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
