import { useEffect, useState, type FormEvent, type ChangeEvent, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowRight, ArrowUpRight, Award, BookOpen, CalendarDays, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Clock3, Download, FileText, Flame, Globe2, GraduationCap, LockKeyhole, Play, RotateCcw, Send, ShieldCheck, Sparkles, Sun, Trophy, Upload, UserRound, X } from "lucide-react";
import { Button, EmptyState, Eyebrow, LinkButton, ProgressBar, SectionHeading } from "../components/common";
import { CourseCard } from "../components/cards";
import { useApp } from "../context/AppContext";
import { courses, getCourseLessons, getCourseProgress, type Course } from "../data/catalog";
import { assignments, quizzes, type Assignment, type Quiz, type QuizQuestion } from "../data/content";
import { usePageMeta } from "../utils/usePageMeta";
import { NotFoundPage } from "./MarketingPages";

const weeklyActivity = [
  { day: "Mon", hours: 1.2, focus: 1.0 },
  { day: "Tue", hours: 2.1, focus: 1.4 },
  { day: "Wed", hours: 1.6, focus: 1.2 },
  { day: "Thu", hours: 2.8, focus: 2.0 },
  { day: "Fri", hours: 1.4, focus: 1.0 },
  { day: "Sat", hours: 3.1, focus: 2.4 },
  { day: "Sun", hours: 1.8, focus: 1.1 },
];

const chartTooltipStyle = { backgroundColor: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: 10, color: "var(--color-text)", fontSize: 12 };

export function DashboardPage() {
  usePageMeta("Student dashboard", "A personal overview of your EduNova courses, progress, learning streak, and goals.");
  const { profile, enrolledCourseIds, completedLessons, quizResults, preferences, recentlyViewed } = useApp();
  const enrolledCourses = courses.filter((course) => enrolledCourseIds.includes(course.id));
  const completedCount = enrolledCourses.filter((course) => getCourseProgress(course, completedLessons) === 100).length;
  const activeCourse = enrolledCourses.find((course) => getCourseProgress(course, completedLessons) < 100) ?? enrolledCourses[0];
  const learningHours = 28.5 + Object.values(completedLessons).reduce((sum, values) => sum + values.length, 0) * 0.35;
  const quizValues = Object.values(quizResults);
  const quizAverage = quizValues.length ? Math.round(quizValues.reduce((sum, result) => sum + (result.score / Math.max(result.total, 1)) * 100, 0) / quizValues.length) : 87;
  const recommended = courses.filter((course) => !enrolledCourseIds.includes(course.id)).slice(0, 2);
  const recentCourses = recentlyViewed
    .map((id) => courses.find((course) => course.id === id))
    .filter((course): course is Course => Boolean(course))
    .slice(0, 4);

  return <div className="student-page dashboard-overview">
    <div className="student-page-heading"><div><Eyebrow>MONDAY, MAY 26, 2025</Eyebrow><h1>Welcome back, {profile.name.split(" ")[0]}.</h1><p>A little learning today can make a big difference tomorrow.</p></div><LinkButton to="/courses" variant="outline" size="sm" icon={<ArrowRight size={14} />}>Find a new course</LinkButton></div>
    <div className="stats-grid">
      <StatCard icon={<BookOpen size={17} />} tint="lavender" value={String(enrolledCourses.length).padStart(2, "0")} label="Enrolled courses" note="A good place to grow" />
      <StatCard icon={<CheckCircle2 size={17} />} tint="green" value={String(completedCount).padStart(2, "0")} label="Courses completed" note="Every finish is a beginning" />
      <StatCard icon={<Clock3 size={17} />} tint="peach" value={`${learningHours.toFixed(1)}h`} label="Time well spent" note="Learning adds up" />
      <StatCard icon={<Flame size={17} />} tint="yellow" value="07 days" label="Current learning streak" note="Small steps, every day" />
    </div>
    <div className="dashboard-content-grid">
      <section className="dash-panel learning-activity-panel"><div className="dash-panel-heading"><div><Eyebrow>This week / {preferences.weeklyGoal} hour goal</Eyebrow><h2>Your learning rhythm</h2></div><span className="mini-chart-legend"><i /> Hours learned</span></div><div className="activity-chart"><ResponsiveContainer width="100%" height={225}><BarChart data={weeklyActivity} barGap={7} margin={{ top: 10, right: 4, left: -20, bottom: 0 }}><CartesianGrid stroke="var(--color-border)" vertical={false} strokeDasharray="4 5" /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "var(--color-muted)", fontSize: 11 }} dy={8} /><YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--color-muted)", fontSize: 10 }} tickFormatter={(value: number) => `${value}h`} /><Tooltip contentStyle={chartTooltipStyle} cursor={{ fill: "var(--color-soft)" }} formatter={(value) => [`${value} hours`, "Learning"]} /><Bar dataKey="hours" fill="var(--color-primary)" radius={[5, 5, 1, 1]} maxBarSize={26} /></BarChart></ResponsiveContainer></div><div className="activity-footer"><span><strong>13.8 hrs</strong> of focused learning</span><span className="positive-change"><Sparkles size={13} /> {Math.min(100, Math.round((13.8 / preferences.weeklyGoal) * 100))}% of your weekly goal</span></div></section>
      <section className="dash-panel progress-panel"><div className="dash-panel-heading"><div><Eyebrow>Course progress</Eyebrow><h2>Keep your momentum.</h2></div><Link to="/my-courses" className="small-text-link">All courses <ArrowRight size={13} /></Link></div>{enrolledCourses.slice(0, 4).map((course) => <DashboardCourseProgress course={course} key={course.id} />)}{enrolledCourses.length === 0 && <p className="muted-copy">Enroll in a course to see your progress here.</p>}</section>
    </div>
    <div className="dashboard-content-grid dashboard-content-grid-secondary">
      <section className="dash-panel continue-panel"><div className="dash-panel-heading"><div><Eyebrow>Pick up where you left off</Eyebrow><h2>Continue learning</h2></div><Link to="/my-courses" className="small-text-link">My courses <ArrowRight size={13} /></Link></div>{activeCourse ? <ContinueCourse course={activeCourse} /> : <EmptyState title="Choose your first course" description="Your dashboard will keep track of your learning as you go." action={<LinkButton to="/courses" size="sm">Browse courses</LinkButton>} />}</section>
      <section className="dash-panel streak-panel"><div className="dash-panel-heading"><div><Eyebrow>Showing up counts</Eyebrow><h2>Your learning streak</h2></div><Flame size={19} className="streak-flame" /></div><div className="streak-number"><strong>07</strong><span>days in a row</span></div><div className="streak-days">{["M", "T", "W", "T", "F", "S", "S"].map((day, index) => <span key={`${day}-${index}`} className={index < 5 ? "streak-day-done" : ""}><i>{index < 5 ? <Check size={12} /> : day}</i><small>{["M", "T", "W", "T", "F", "S", "S"][index]}</small></span>)}</div><p>You're showing up for yourself. Keep it simple and keep it going.</p><Link to="/learning-paths" className="text-link">See your learning path <ArrowRight size={14} /></Link></section>
    </div>
    <div className="dashboard-content-grid dashboard-content-grid-secondary">
      <section className="dash-panel deadline-panel"><div className="dash-panel-heading"><div><Eyebrow>Make something with what you know</Eyebrow><h2>Upcoming assignments</h2></div><Link to="/assignments" className="small-text-link">View all <ArrowRight size={13} /></Link></div>{assignments.filter((item) => item.status !== "Submitted").slice(0, 3).map((assignment) => <DeadlineRow assignment={assignment} key={assignment.id} />)}</section>
      <section className="dash-panel quiz-history-panel"><div className="dash-panel-heading"><div><Eyebrow>Practice in small steps</Eyebrow><h2>Quiz confidence</h2></div><Link to="/quizzes" className="small-text-link">Practice now <ArrowRight size={13} /></Link></div><div className="quiz-score-large"><strong>{quizAverage}%</strong><span>sample average score</span></div><div className="quiz-score-chart"><ResponsiveContainer width="100%" height={115}><AreaChart data={[{ day: "1", score: 52 }, { day: "2", score: 58 }, { day: "3", score: 56 }, { day: "4", score: 69 }, { day: "5", score: 66 }, { day: "6", score: quizAverage }]}><defs><linearGradient id="quizFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.22} /><stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} /></linearGradient></defs><Area type="monotone" dataKey="score" stroke="var(--color-primary)" strokeWidth={2.5} fill="url(#quizFill)" /><XAxis dataKey="day" hide /><YAxis hide domain={[0, 100]} /><Tooltip contentStyle={chartTooltipStyle} formatter={(value) => [`${value}%`, "Score"]} /></AreaChart></ResponsiveContainer></div><p className="quiz-history-caption">Every question is a chance to make a new connection.</p></section>
    </div>
    {recentCourses.length > 0 && (
      <section className="dashboard-recent">
        <div className="dashboard-recent-heading">
          <div><Eyebrow>Just visited</Eyebrow><h2>Recently viewed</h2></div>
          <Link to="/courses" className="small-text-link">Browse more <ArrowRight size={13} /></Link>
        </div>
        <div className="recent-course-grid">
          {recentCourses.map((course) => (
            <Link key={course.id} className="recent-course-card" to={`/courses/${course.id}`}>
              <img src={course.image} alt="" loading="lazy" />
              <span className="recent-course-copy">
                <small>{course.category}</small>
                <strong>{course.title}</strong>
                <ProgressBar value={getCourseProgress(course, completedLessons)} compact label="Your progress" />
              </span>
              <ArrowUpRight size={14} />
            </Link>
          ))}
        </div>
      </section>
    )}
    <section className="dashboard-recommended"><SectionHeading eyebrow="A good next step" title="Picked for your curiosity." action={<Link to="/courses" className="small-text-link">Explore all <ArrowRight size={13} /></Link>} /><div className="course-grid course-grid-two">{recommended.map((course) => <CourseCard course={course} key={course.id} />)}</div></section>
    <p className="local-data-notice"><LockKeyhole size={14} /> Progress, streaks, and results are local demo data stored in this browser only.</p>
  </div>;
}

function StatCard({ icon, tint, value, label, note }: { icon: ReactNode; tint: string; value: string; label: string; note: string }) {
  return <article className="stat-card"><span className={`stat-icon stat-${tint}`}>{icon}</span><div className="stat-main"><strong>{value}</strong><span>{label}</span><small>{note}</small></div><ArrowUpRight className="stat-mark" size={14} aria-hidden="true" /></article>;
}

function DashboardCourseProgress({ course }: { course: Course }) {
  const { completedLessons } = useApp();
  const progress = getCourseProgress(course, completedLessons);
  return <Link to={`/learn/${course.id}`} className="progress-course-row"><img src={course.image} alt="" /><span className="progress-course-copy"><strong>{course.title}</strong><small>{course.category}</small><ProgressBar value={progress} compact /></span><span className="progress-course-value">{progress}%</span></Link>;
}

function ContinueCourse({ course }: { course: Course }) {
  const { completedLessons } = useApp();
  const progress = getCourseProgress(course, completedLessons);
  const nextLesson = getCourseLessons(course).find((lesson) => !completedLessons[course.id]?.includes(lesson.id)) ?? getCourseLessons(course)[0];
  return <div className="continue-course-card"><div className="continue-course-image"><img src={course.image} alt="" /><span><Play size={18} fill="currentColor" /></span><small>RESUME</small></div><div className="continue-course-info"><div><span>{course.category} / {course.level}</span><h3>{course.title}</h3><p>Next up: {nextLesson?.title ?? "Course orientation"}</p></div><ProgressBar value={progress} label="Your progress" /><LinkButton to={`/learn/${course.id}`} icon={<ArrowRight size={15} />}>Continue learning</LinkButton></div></div>;
}

function DeadlineRow({ assignment }: { assignment: Assignment }) {
  const course = courses.find((item) => item.id === assignment.courseId);
  return <Link to="/assignments" className="deadline-row"><span className="deadline-date"><CalendarDays size={15} /><small>{assignment.dueDate.split(" ").slice(0, 2).join(" ")}</small></span><span className="deadline-copy"><strong>{assignment.title}</strong><small>{course?.title ?? "Course practice"}</small></span><span className={`assignment-status status-${assignment.status.toLowerCase().replace(/ /g, "-")}`}>{assignment.status}</span><ArrowRight size={14} /></Link>;
}

export function MyCoursesPage({ bookmarksOnly = false }: { bookmarksOnly?: boolean }) {
  usePageMeta(bookmarksOnly ? "Saved courses" : "My courses", bookmarksOnly ? "Review courses you have bookmarked for later." : "Continue, revisit, and celebrate the courses in your EduNova learning space.");
  const { enrolledCourseIds, bookmarks, completedLessons } = useApp();
  const [tab, setTab] = useState(bookmarksOnly ? "Saved" : "All courses");
  const [search, setSearch] = useState("");
  const all = bookmarksOnly ? courses.filter((course) => bookmarks.includes(course.id)) : courses.filter((course) => enrolledCourseIds.includes(course.id));
  const filtered = all.filter((course) => {
    const progress = getCourseProgress(course, completedLessons);
    const tabMatch = tab === "All courses" || tab === "Saved" ? true : tab === "In progress" ? progress > 0 && progress < 100 : progress === 100;
    return tabMatch && `${course.title} ${course.category} ${course.subtitle}`.toLowerCase().includes(search.toLowerCase());
  });
  const tabItems = bookmarksOnly ? ["Saved"] : ["All courses", "In progress", "Completed"];
  return <div className="student-page">
    <div className="student-page-heading"><div><Eyebrow>{bookmarksOnly ? "A thoughtful shortlist" : "Your learning library"}</Eyebrow><h1>{bookmarksOnly ? "Saved for later." : "My courses."}</h1><p>{bookmarksOnly ? "A collection of things you might like to learn next." : "Pick up a lesson, revisit an idea, or make the next course yours."}</p></div>{!bookmarksOnly && <LinkButton to="/courses" size="sm" icon={<ArrowRight size={14} />}>Discover courses</LinkButton>}</div>
    <div className="my-courses-toolbar"><div className="course-tabs" role="tablist" aria-label="Filter my courses">{tabItems.map((item) => <button key={item} type="button" role="tab" aria-selected={tab === item} className={tab === item ? "course-tab-active" : ""} onClick={() => setTab(item)}>{item}{item === "All courses" && <small>{all.length}</small>}</button>)}</div><label className="directory-search"><span className="sr-only">Search my courses</span><BookOpen size={16} /><input placeholder="Search my courses" value={search} onChange={(event) => setSearch(event.target.value)} /></label></div>
    {filtered.length ? <div className="my-course-list">{filtered.map((course) => <MyCourseRow course={course} saved={bookmarksOnly} key={course.id} />)}</div> : <EmptyState title={bookmarksOnly ? "Your saved list is ready for ideas" : "No courses in this view"} description={bookmarksOnly ? "Bookmark a course while exploring and it will be waiting here." : "Try another filter, or find a course that feels right for you."} action={<LinkButton to="/courses" variant="outline" size="sm">Explore courses</LinkButton>} />}
    <p className="local-data-notice"><LockKeyhole size={14} /> Your enrollment and progress demo are saved in this browser only.</p>
  </div>;
}

function MyCourseRow({ course, saved }: { course: Course; saved: boolean }) {
  const { completedLessons, enrolledCourseIds } = useApp();
  const progress = getCourseProgress(course, completedLessons);
  const enrolled = enrolledCourseIds.includes(course.id);
  return <article className="my-course-row"><Link to={`/courses/${course.id}`} className="my-course-thumb"><img src={course.image} alt="" /></Link><div className="my-course-info"><div className="course-kicker"><span>{course.category}</span><span>{course.level}</span></div><Link to={`/courses/${course.id}`}><h3>{course.title}</h3></Link><p>{saved ? course.subtitle : `Updated recently / ${course.duration}`}</p><ProgressBar value={enrolled ? progress : 0} label={enrolled ? "Course progress" : "Not started"} /></div><div className="my-course-row-action">{enrolled ? <LinkButton to={`/learn/${course.id}`} size="sm" icon={<ArrowRight size={14} />}>{progress === 100 ? "Review course" : "Continue learning"}</LinkButton> : <LinkButton to={`/courses/${course.id}`} variant="outline" size="sm">View course</LinkButton>}<small>{progress === 100 ? "Completed" : enrolled ? "Last accessed today" : "Saved for later"}</small></div></article>;
}

export function LearningPlayerPage() {
  const { courseId = "" } = useParams();
  const course = courses.find((item) => item.id === courseId);
  const { enrolledCourseIds, enroll, completedLessons, toggleLesson, notes, saveNote, notify } = useApp();
  const [lessonIndex, setLessonIndex] = useState(0);
  const [openModule, setOpenModule] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState("Overview");
  const [note, setNote] = useState("");
  const [discussionText, setDiscussionText] = useState("");
  const [discussion, setDiscussion] = useState(["What was your biggest takeaway from this lesson?", "The short project walkthrough made the workflow click for me."]);
  const allLessons = course ? getCourseLessons(course) : [];
  const currentLesson = allLessons[lessonIndex];
  const isEnrolled = course ? enrolledCourseIds.includes(course.id) : false;
  const completed = course ? completedLessons[course.id] ?? [] : [];
  const progress = course ? getCourseProgress(course, completedLessons) : 0;
  usePageMeta(course ? `Learn: ${course.title}` : "Learning player", "A focused learning player for your EduNova course lessons, notes, resources, and discussion demo.");

  useEffect(() => {
    setLessonIndex(0);
    setOpenModule(0);
  }, [course?.id]);
  useEffect(() => {
    if (currentLesson) setNote(notes[currentLesson.id] ?? "");
  }, [currentLesson?.id, notes]);

  if (!course) return <NotFoundPage />;
  if (!isEnrolled) return <div className="player-locked page-container"><div className="player-locked-art"><img src={course.image} alt="" /><span><LockKeyhole size={22} /></span></div><Eyebrow>Your learning space</Eyebrow><h1>Ready when you are.</h1><p>Enroll in <strong>{course.title}</strong> to start the first lesson. This is a frontend demo; no payment is processed.</p><Button size="lg" onClick={() => { enroll(course.id); notify(`You're enrolled in ${course.title}.`); }}>Enroll in this course <ArrowRight size={16} /></Button><Link to={`/courses/${course.id}`} className="text-link">Back to course details <ArrowRight size={14} /></Link></div>;

  const goToLesson = (nextIndex: number) => {
    const safe = Math.max(0, Math.min(allLessons.length - 1, nextIndex));
    setLessonIndex(safe);
    const moduleIndex = Math.floor(safe / 3);
    setOpenModule(moduleIndex);
    setPlaying(false);
  };
  const toggleCurrentComplete = () => {
    if (!currentLesson) return;
    if (!completed.includes(currentLesson.id)) {
      toggleLesson(course.id, currentLesson.id);
      notify(lessonIndex === allLessons.length - 1 ? "Lesson complete. You finished this course." : "Lesson complete. Your progress has been saved.");
      if (lessonIndex < allLessons.length - 1) goToLesson(lessonIndex + 1);
    } else {
      notify("This lesson is already marked complete.", "info");
    }
  };
  const submitDiscussion = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!discussionText.trim()) return;
    setDiscussion((current) => [discussionText.trim(), ...current]);
    setDiscussionText("");
    notify("Your comment is visible in this demo session.", "info");
  };
  const downloadResource = (label: string) => {
    const blob = new Blob([`${label}\n\nEduNova course resource demo. Replace this text with your licensed learning material.`], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${label.toLowerCase().replace(/ /g, "-")}.txt`;
    anchor.click();
    URL.revokeObjectURL(url);
    notify(`${label} downloaded as a demo resource.`, "info");
  };

  return <div className="learning-player page-container">
    <div className="player-topline"><div><Link to="/my-courses">My courses</Link><span>/</span><span>{course.title}</span></div><span className="player-local-note"><LockKeyhole size={13} /> Progress saves in this browser</span></div>
    <div className="player-main-grid">
      <div className="player-content-column">
        <div className={`video-placeholder ${playing ? "video-preview-active" : ""}`} style={{ backgroundImage: `linear-gradient(90deg,rgba(18,25,45,.55),rgba(18,25,45,.04)),url("${course.image}")` }}>
          <div className="video-label"><span>EDUNOVA / LESSON {String(lessonIndex + 1).padStart(2, "0")}</span><small>Video placeholder</small></div>
          <button type="button" className="video-play-button" aria-label={playing ? "Pause demo lesson preview" : "Play demo lesson preview"} onClick={() => { setPlaying((current) => !current); notify(playing ? "Demo preview paused." : "Demo preview mode started. Replace this placeholder with your lesson video.", "info"); }}>{playing ? <span className="pause-symbol" /> : <Play size={23} fill="currentColor" />}</button>
          <div className="video-bottom-bar"><span>{playing ? "DEMO PREVIEW / NO VIDEO STREAM" : "REPLACEABLE LESSON PREVIEW"}</span><span>16:9 / {currentLesson?.duration}</span></div>
          {playing && <div className="video-preview-message">Add your own lesson video to start learning.</div>}
        </div>
        <div className="lesson-heading"><div><span className="lesson-label">LESSON {String(lessonIndex + 1).padStart(2, "0")} <i>/</i> MODULE {String(Math.floor(lessonIndex / 3) + 1).padStart(2, "0")}</span><h1>{currentLesson?.title}</h1><p>{course.title} <span>/</span> {currentLesson?.duration}</p></div><span className="lesson-complete-badge">{completed.includes(currentLesson?.id ?? "") ? <><Check size={14} /> Completed</> : "In progress"}</span></div>
        <div className="player-progress-row"><ProgressBar value={progress} label="Course progress" /><span>{completed.length} of {course.lessonCount} lessons</span></div>
        {progress === 100 && (
          <div className="course-complete-banner" role="status">
            <span className="complete-confetti" aria-hidden="true">{Array.from({ length: 14 }, (_, index) => <i key={index} />)}</span>
            <span className="complete-medal"><Award size={18} /></span>
            <div><strong>Course complete. Look at you go.</strong><p>Every lesson is finished. Preview your demo certificate or revisit any lesson.</p></div>
            <Link to="/certificates" className="btn btn-soft btn-sm">View certificate <ArrowRight size={14} /></Link>
          </div>
        )}
        <nav className="lesson-tabs" aria-label="Lesson information">{["Overview", "Resources", "Notes", "Discussion"].map((tab) => <button key={tab} type="button" className={activeTab === tab ? "lesson-tab-active" : ""} aria-current={activeTab === tab ? "page" : undefined} onClick={() => setActiveTab(tab)}>{tab}{tab === "Resources" && <span>2</span>}</button>)}</nav>
        <div className="lesson-tab-content">
          {activeTab === "Overview" && <div className="lesson-overview"><Eyebrow>In this lesson</Eyebrow><p>{course.description}</p><h3>What you'll take away</h3><ul>{course.outcomes.slice(0, 3).map((outcome) => <li key={outcome}><Check size={15} />{outcome}</li>)}</ul><div className="instructor-note"><img src={instructorsForCourse(course.instructorId)?.image} alt="" /><p><strong>A note from your instructor</strong><br />Take your time, pause when you need to, and make the examples your own. The most useful learning usually happens when you try it for yourself.</p></div></div>}
          {activeTab === "Resources" && <div className="resource-list"><Eyebrow>Resources for this course</Eyebrow><ResourceItem title="Lesson notes & key ideas" detail="PDF-style text resource / 1 page" onDownload={() => downloadResource("Lesson notes and key ideas")} /><ResourceItem title="Practice project brief" detail="Project prompt / 10 minute activity" onDownload={() => downloadResource("Practice project brief")} /><p className="small-disclaimer">These replaceable text files are local frontend examples, not instructor-uploaded materials.</p></div>}
          {activeTab === "Notes" && <div className="lesson-notes"><Eyebrow>Your private learning notes</Eyebrow><label htmlFor="lesson-notes">Capture an idea or question while it is fresh.</label><textarea id="lesson-notes" rows={7} placeholder="Write a note for yourself..." value={note} onChange={(event) => { setNote(event.target.value); if (currentLesson) saveNote(currentLesson.id, event.target.value); }} /><span><Check size={13} /> Notes are saved in this browser.</span></div>}
          {activeTab === "Discussion" && <div className="lesson-discussion"><Eyebrow>Learning together / demo discussion</Eyebrow><form onSubmit={submitDiscussion}><label className="sr-only" htmlFor="discussion-message">Add to the discussion</label><textarea id="discussion-message" rows={3} placeholder="Share a thought or ask a question..." value={discussionText} onChange={(event) => setDiscussionText(event.target.value)} /><Button type="submit" size="sm" icon={<Send size={14} />}>Add comment</Button></form><div className="discussion-list">{discussion.map((comment, index) => <article className="discussion-comment" key={`${comment}-${index}`}><span className="discussion-avatar">{index === 0 ? "AM" : "EN"}</span><div><strong>{index === 0 ? "Alex Morgan" : "EduNova learner"}<small>{index === 0 ? "Just now / local demo" : "Earlier today / sample comment"}</small></strong><p>{comment}</p></div></article>)}</div><p className="small-disclaimer">Discussion comments are temporary and stay in this browser session.</p></div>}
        </div>
        <div className="lesson-navigation"><button type="button" className="btn btn-outline btn-sm" disabled={lessonIndex === 0} onClick={() => goToLesson(lessonIndex - 1)}><ChevronLeft size={15} /> Previous lesson</button><Button size="sm" variant={completed.includes(currentLesson?.id ?? "") ? "soft" : "primary"} onClick={toggleCurrentComplete}>{completed.includes(currentLesson?.id ?? "") ? "Lesson completed" : "Mark complete & continue"} <Check size={15} /></Button><button type="button" className="btn btn-outline btn-sm" disabled={lessonIndex === allLessons.length - 1} onClick={() => goToLesson(lessonIndex + 1)}>Next lesson <ChevronRight size={15} /></button></div>
      </div>
      <aside className="player-sidebar"><div className="player-sidebar-heading"><div><Eyebrow>Your course</Eyebrow><h2>{course.title}</h2></div><span>{progress}%</span></div><ProgressBar value={progress} label="Course progress" />
        <div className="player-curriculum">{course.modules.map((module, moduleIndex) => <section className="player-module" key={module.id}><button type="button" className="player-module-heading" aria-expanded={openModule === moduleIndex} onClick={() => setOpenModule(openModule === moduleIndex ? -1 : moduleIndex)}><span className="player-module-number">{String(moduleIndex + 1).padStart(2, "0")}</span><span><strong>{module.title}</strong><small>{module.lessons.length} lessons</small></span><ChevronDown size={15} /></button>{openModule === moduleIndex && <div className="player-lesson-list">{module.lessons.map((lesson, lessonNumber) => {
            const globalIndex = moduleIndex * 3 + lessonNumber;
            const done = completed.includes(lesson.id);
            const active = globalIndex === lessonIndex;
            return <button key={lesson.id} type="button" className={`player-lesson ${active ? "player-lesson-active" : ""}`} aria-current={active ? "step" : undefined} onClick={() => goToLesson(globalIndex)}><span>{done ? <Check size={13} /> : <Play size={11} />}</span><span className="player-lesson-title">{lesson.title}{lesson.preview && <small>Preview</small>}</span><time>{lesson.duration}</time></button>;
          })}</div>}</section>)}</div>
        <div className="player-sidebar-footer"><div><span className="mini-instructor-avatar"><img src={instructorsForCourse(course.instructorId)?.image} alt="" /></span><div><strong>{instructorsForCourse(course.instructorId)?.name}</strong><small>Your course instructor</small></div></div><Link to={`/courses/${course.id}`} aria-label="View course overview"><ArrowRight size={15} /></Link></div>
      </aside>
    </div>
  </div>;
}

function instructorsForCourse(instructorId: string) {
  return instructorCache.find((instructor) => instructor.id === instructorId);
}

import { instructors as instructorCache } from "../data/content";

function ResourceItem({ title, detail, onDownload }: { title: string; detail: string; onDownload: () => void }) {
  return <div className="resource-item"><span><FileText size={18} /></span><div><strong>{title}</strong><small>{detail}</small></div><button type="button" aria-label={`Download ${title}`} onClick={onDownload}><Download size={16} /></button></div>;
}

export function QuizzesPage() {
  usePageMeta("Practice quizzes", "Take interactive demo quizzes, get immediate feedback, and track your scores locally.");
  const [selectedQuizId, setSelectedQuizId] = useState(quizzes[0]?.id ?? "");
  const quiz = quizzes.find((item) => item.id === selectedQuizId) ?? quizzes[0];
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [questionIndex, setQuestionIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const { quizResults, setQuizResult, notify } = useApp();
  const question = quiz?.questions[questionIndex];
  const result = quiz ? quizResults[quiz.id] : undefined;
  const answeredCount = quiz ? quiz.questions.filter((item) => answers[item.id]).length : 0;
  const score = quiz ? quiz.questions.filter((item) => answers[item.id] === item.answer).length : 0;

  useEffect(() => { setAnswers({}); setQuestionIndex(0); setSubmitted(false); setError(""); }, [selectedQuizId]);

  const chooseQuiz = (quizId: string) => setSelectedQuizId(quizId);
  const selectAnswer = (questionId: string, answer: string) => {
    setAnswers((current) => ({ ...current, [questionId]: answer }));
    setError("");
  };
  const submitQuiz = () => {
    if (!quiz) return;
    if (answeredCount < quiz.questions.length) {
      setError(`Answer all ${quiz.questions.length} questions before you submit. ${quiz.questions.length - answeredCount} remaining.`);
      return;
    }
    setSubmitted(true);
    setQuizResult(quiz.id, score, quiz.questions.length);
    notify(`Quiz complete. You scored ${score} out of ${quiz.questions.length}.`);
  };
  const retake = () => { setAnswers({}); setQuestionIndex(0); setSubmitted(false); setError(""); };

  useEffect(() => {
    const handleQuizKeys = (event: KeyboardEvent) => {
      if (!quiz || submitted) return;
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      const current = quiz.questions[questionIndex];
      if (!current) return;
      const numeric = Number(event.key);
      if (numeric >= 1 && numeric <= current.options.length) {
        const option = current.options[numeric - 1];
        if (option) selectAnswer(current.id, option);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setQuestionIndex((index) => Math.min(quiz.questions.length - 1, index + 1));
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setQuestionIndex((index) => Math.max(0, index - 1));
      }
    };
    window.addEventListener("keydown", handleQuizKeys);
    return () => window.removeEventListener("keydown", handleQuizKeys);
  }, [quiz, submitted, questionIndex]);

  if (!quiz) return null;
  return <div className="student-page quiz-page">
    <div className="student-page-heading"><div><Eyebrow>Practice without pressure</Eyebrow><h1>Check what you know.</h1><p>Short quizzes help you notice what is sticking and what you might revisit.</p></div><div className="quiz-score-mini"><span><Trophy size={16} /></span><div><strong>{result ? `${result.score}/${result.total}` : "Ready"}</strong><small>Last result</small></div></div></div>
    <div className="quiz-layout"><aside className="quiz-list-sidebar"><Eyebrow>Practice sets</Eyebrow>{quizzes.map((item) => <button type="button" key={item.id} onClick={() => chooseQuiz(item.id)} className={selectedQuizId === item.id ? "quiz-list-item quiz-list-active" : "quiz-list-item"}><span className="quiz-list-icon"><CheckCircle2 size={17} /></span><span><strong>{item.title}</strong><small>{item.questions.length} questions / {item.duration}</small></span>{quizResults[item.id] && <span className="quiz-list-result">{quizResults[item.id]?.score}/{quizResults[item.id]?.total}</span>}</button>)}<div className="quiz-privacy-note"><LockKeyhole size={14} /> Results are saved on this device only.</div></aside>
      <QuizEngine quiz={quiz} answers={answers} questionIndex={questionIndex} question={question} submitted={submitted} score={score} answeredCount={answeredCount} error={error} onSelect={selectAnswer} onQuestion={setQuestionIndex} onSubmit={submitQuiz} onRetake={retake} />
    </div>
  </div>;
}

function QuizEngine({ quiz, answers, questionIndex, question, submitted, score, answeredCount, error, onSelect, onQuestion, onSubmit, onRetake }: { quiz: Quiz; answers: Record<string, string>; questionIndex: number; question?: QuizQuestion; submitted: boolean; score: number; answeredCount: number; error: string; onSelect: (questionId: string, answer: string) => void; onQuestion: (index: number) => void; onSubmit: () => void; onRetake: () => void }) {
  const percent = Math.round((answeredCount / quiz.questions.length) * 100);
  return <section className="quiz-engine"><div className="quiz-engine-header"><div><Eyebrow>{quiz.duration} / {quiz.questions.length} questions</Eyebrow><h2>{quiz.title}</h2><p>{quiz.description}</p></div><span className="quiz-progress-label">{submitted ? "Complete" : `${answeredCount} / ${quiz.questions.length} answered`}</span></div><ProgressBar value={submitted ? 100 : percent} label="Quiz progress" />
    {!submitted ? <>
      <div className="quiz-question-wrap"><div className="quiz-question-meta"><div className="quiz-question-number">QUESTION {String(questionIndex + 1).padStart(2, "0")} <span>/ {String(quiz.questions.length).padStart(2, "0")}</span></div><span className="quiz-type-badge">{question?.type === "true-false" ? "True / False" : "Multiple choice"}</span><span className="quiz-key-hint">Press 1-{question?.options.length} to answer</span></div><h3>{question?.question}</h3><div className="answer-options" role="radiogroup" aria-label={`Question ${questionIndex + 1} answer choices`}>{question?.options.map((option, index) => { const selected = answers[question.id] === option; return <button type="button" role="radio" aria-checked={selected} aria-keyshortcuts={String(index + 1)} className={`answer-option ${selected ? "answer-option-selected" : ""}`} key={option} onClick={() => onSelect(question.id, option)}><span className="answer-letter">{String.fromCharCode(65 + index)}</span><span>{option}</span>{selected && <Check size={16} />}</button>; })}</div></div>
      <div className="quiz-question-nav"><button type="button" className="btn btn-outline btn-sm" disabled={questionIndex === 0} onClick={() => onQuestion(questionIndex - 1)}><ChevronLeft size={15} /> Previous</button><div className="question-dots" aria-label="Question navigation">{quiz.questions.map((item, index) => <button type="button" key={item.id} aria-label={`Go to question ${index + 1}`} aria-current={questionIndex === index ? "step" : undefined} className={`${questionIndex === index ? "question-dot-current" : ""} ${answers[item.id] ? "question-dot-answered" : ""}`} onClick={() => onQuestion(index)}>{index + 1}</button>)}</div><button type="button" className="btn btn-outline btn-sm" disabled={questionIndex === quiz.questions.length - 1} onClick={() => onQuestion(questionIndex + 1)}>Next <ChevronRight size={15} /></button></div>
      <div className="quiz-submit-row"><div className="quiz-submit-note"><span>{error && <p className="form-error" role="alert">{error}</p>}<small>Demo pass mark: 70% / {Math.ceil(quiz.questions.length * 0.7)} of {quiz.questions.length} correct. You can retake this quiz as often as you like.</small></span></div><Button size="lg" onClick={onSubmit}>Submit quiz <ArrowRight size={15} /></Button></div>
    </> : <div className="quiz-results"><div className="quiz-result-summary"><span className={score / quiz.questions.length >= 0.7 ? "result-icon result-pass" : "result-icon result-review"}>{score / quiz.questions.length >= 0.7 ? <Award size={24} /> : <RotateCcw size={23} />}</span><div><span className="result-kicker">{score / quiz.questions.length >= 0.7 ? "WELL DONE" : "KEEP PRACTICING"}</span><h3>{score} <small>/ {quiz.questions.length}</small></h3><p>{score / quiz.questions.length >= 0.7 ? "You've reached the demo pass mark. Keep the momentum going." : "Review the explanations, then take the quiz again when you're ready."}</p></div><div className="result-percent">{Math.round((score / quiz.questions.length) * 100)}<small>%</small></div></div><div className="answer-review-list">{quiz.questions.map((item, index) => { const correct = answers[item.id] === item.answer; return <article className={`answer-review ${correct ? "answer-review-correct" : "answer-review-incorrect"}`} key={item.id}><div><span>{correct ? <Check size={14} /> : <X size={14} />}</span><div><strong>{String(index + 1).padStart(2, "0")} / {item.question}</strong><small>Your answer: {answers[item.id] || "Not answered"}{!correct && <><br />Correct answer: {item.answer}</>}</small><p>{item.explanation}</p></div></div></article>; })}</div><Button variant="outline" onClick={onRetake} icon={<RotateCcw size={15} />}>Retake quiz</Button></div>}
  </section>;
}

export function AssignmentsPage() {
  usePageMeta("Practice assignments", "Explore course assignments and submit local text or file-name demonstrations without uploading anything.");
  const { assignmentSubmissions } = useApp();
  const [status, setStatus] = useState("All assignments");
  const filtered = assignments.filter((item) => status === "All assignments" || (assignmentSubmissions[item.id] ? "Submitted" : item.status) === status);
  const statusCounts: Record<string, number> = {
    "All assignments": assignments.length,
    "In progress": assignments.filter((item) => item.status === "In progress" && !assignmentSubmissions[item.id]).length,
    Upcoming: assignments.filter((item) => item.status === "Upcoming" && !assignmentSubmissions[item.id]).length,
    Submitted: assignments.filter((item) => item.status === "Submitted" || Boolean(assignmentSubmissions[item.id])).length,
  };
  return <div className="student-page assignments-page">
    <div className="student-page-heading"><div><Eyebrow>Put the ideas to work</Eyebrow><h1>Practice makes it yours.</h1><p>Small assignments help you use a new idea before the details fade.</p></div><span className="assignment-total"><FileText size={17} /> {assignments.length} practice prompts</span></div>
    <div className="assignment-demo-banner"><span><Upload size={16} /></span><p><strong>Frontend-only submission demo.</strong> Text and selected file names are saved in this browser. Files are not uploaded to a server.</p></div>
    <div className="assignment-tabs" role="tablist" aria-label="Filter assignments">{["All assignments", "In progress", "Upcoming", "Submitted"].map((item) => <button type="button" role="tab" aria-selected={status === item} className={status === item ? "course-tab-active" : ""} key={item} onClick={() => setStatus(item)}>{item}<small>{statusCounts[item]}</small></button>)}</div>
    <div className="assignment-list">{filtered.map((assignment) => <AssignmentCard assignment={assignment} key={assignment.id} />)}</div>
    {!filtered.length && <EmptyState title="No assignments in this view" description="Choose another filter to explore your practice prompts." />}
  </div>;
}

function AssignmentCard({ assignment }: { assignment: Assignment }) {
  const { assignmentSubmissions, submitAssignment, notify } = useApp();
  const [expanded, setExpanded] = useState(false);
  const [text, setText] = useState(assignmentSubmissions[assignment.id]?.text ?? "");
  const [fileName, setFileName] = useState(assignmentSubmissions[assignment.id]?.fileName ?? "");
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const course = courses.find((item) => item.id === assignment.courseId);
  const submission = assignmentSubmissions[assignment.id];
  const currentStatus = submission ? "Submitted" : assignment.status;
  const pickFile = (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    setFileName(file.name);
    setError("");
  };
  const fileSelected = (event: ChangeEvent<HTMLInputElement>) => pickFile(event.target.files);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!text.trim() && !fileName) { setError("Add a short response or choose a file name to continue."); return; }
    submitAssignment(assignment.id, text, fileName);
    setError("");
    notify("Your demo submission is saved in this browser. No file was uploaded.", "info");
    setExpanded(false);
  };
  return <article className={`assignment-card ${expanded ? "assignment-card-open" : ""}`}><button type="button" className="assignment-card-heading" aria-expanded={expanded} onClick={() => setExpanded((value) => !value)}><span className="assignment-date-icon"><CalendarDays size={18} /></span><span className="assignment-main-copy"><span className="course-kicker"><span>{course?.title ?? "EduNova course"}</span></span><strong>{assignment.title}</strong><small>Due {assignment.dueDate} <i> / </i> 20-40 min</small></span><span className={`assignment-status status-${currentStatus.toLowerCase().replace(/ /g, "-")}`}>{currentStatus}</span><ChevronDown size={17} /></button>{expanded && <div className="assignment-details"><p>{assignment.description}</p><div className="assignment-instructions"><strong>Instructions</strong><ol>{assignment.instructions.map((instruction) => <li key={instruction}>{instruction}</li>)}</ol></div>{submission && <div className="submission-saved"><CheckCircle2 size={15} /> Submitted locally {submission.fileName && <span> / {submission.fileName}</span>}</div>}<form className="assignment-submit-form" onSubmit={handleSubmit}><label htmlFor={`submission-${assignment.id}`}>Your response<textarea id={`submission-${assignment.id}`} rows={4} placeholder="Add a note about your work..." value={text} onChange={(event) => setText(event.target.value)} /></label><div className="file-pick-row"><label
  className={`file-pick-label ${dragging ? "file-pick-dragging" : ""}`}
  htmlFor={`file-${assignment.id}`}
  onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
  onDragLeave={() => setDragging(false)}
  onDrop={(event) => { event.preventDefault(); setDragging(false); pickFile(event.dataTransfer.files); }}
><Upload size={15} /><span>{fileName || "Choose a file or drag it here (local demo only)"}</span><input id={`file-${assignment.id}`} type="file" onChange={fileSelected} /></label>{fileName && <button type="button" className="file-clear" aria-label="Remove selected file name" onClick={() => setFileName("")}><X size={12} /> Clear</button>}</div>{error && <p className="form-error" role="alert">{error}</p>}<div className="assignment-submit-actions"><small>Selected file names are kept locally. File contents are never uploaded.</small><Button type="submit" size="sm">{submission ? "Update demo submission" : "Save submission"} <ArrowRight size={14} /></Button></div></form></div>}</article>;
}

export function CertificatesPage() {
  usePageMeta("Certificate center", "Preview and print illustrative EduNova course completion certificates. Certificates are not accredited or verified.");
  const { enrolledCourseIds, completedLessons, profile, updateProfile, notify } = useApp();
  const completedCourses = courses.filter((course) => enrolledCourseIds.includes(course.id) && getCourseProgress(course, completedLessons) === 100);
  const [selectedCourseId, setSelectedCourseId] = useState(completedCourses[0]?.id ?? "");
  const selectedCourse = completedCourses.find((course) => course.id === selectedCourseId) ?? completedCourses[0];
  const completionDate = "May 26, 2025";
  const printCertificate = () => { window.print(); notify("Use your browser's print dialog to save this demo certificate as a PDF.", "info"); };
  return <div className="student-page certificates-page">
    <div className="student-page-heading"><div><Eyebrow>A record of your progress</Eyebrow><h1>Celebrate what you've learned.</h1><p>Your certificates are keepsakes of the work you have put in.</p></div><div className="certificate-count"><Award size={18} /><span><strong>{completedCourses.length}</strong><small>completed courses</small></span></div></div>
    <div className="certificate-disclaimer"><LockKeyhole size={15} /><span>Demo certificates only. They are not accredited, verified, or issued by a real institution.</span></div>
    <div className="certificate-workspace"><div className="certificate-picker"><Eyebrow>Your completed courses</Eyebrow>{completedCourses.length ? completedCourses.map((course) => <button type="button" className={selectedCourse?.id === course.id ? "certificate-course certificate-course-active" : "certificate-course"} onClick={() => setSelectedCourseId(course.id)} key={course.id}><img src={course.image} alt="" /><span><strong>{course.title}</strong><small>Completed / {completionDate}</small></span><ArrowRight size={15} /></button>) : <p className="muted-copy">Complete a course to unlock a certificate preview.</p>}<label className="certificate-name-field">Name on your certificate<input value={profile.name} onChange={(event) => updateProfile("name", event.target.value)} /></label></div>
      <div className="certificate-preview-column">
        {selectedCourse ? (
          <>
            <div className="certificate-paper" id="certificate-preview">
              <div className="certificate-paper-inner">
                <div className="certificate-brand"><span><GraduationCap size={19} /></span><strong>EduNova</strong></div>
                <span className="certificate-eyebrow">DEMO CERTIFICATE OF COMPLETION</span>
                <h2>Certificate<br />of learning</h2>
                <p className="certificate-intro">This is to recognize that</p>
                <strong className="certificate-student-name">{profile.name || "Your name"}</strong>
                <p className="certificate-course-completed">has completed the course</p>
                <h3>{selectedCourse.title}</h3>
                <p className="certificate-description">With curiosity, care, and a commitment to growing their craft.</p>
                <div className="certificate-signoff">
                  <div><span>{completionDate}</span><small>Completion date</small></div>
                  <div className="certificate-seal"><Award size={25} /><small>DEMO / NOT VERIFIED</small></div>
                  <div><span>EduNova Learning</span><small>Issued by</small></div>
                </div>
                <span className="certificate-watermark">EDUNOVA / LEARNING</span>
              </div>
            </div>
            <div className="certificate-preview-actions"><span><ShieldCheck size={14} /> Demo certificate / not an official credential</span><Button onClick={printCertificate} icon={<Download size={15} />}>Print / save as PDF</Button></div>
          </>
        ) : <EmptyState title="No certificate selected" description="Choose a completed course to preview your certificate." />}
      </div>
      </div>
    <p className="local-data-notice"><LockKeyhole size={14} /> Completion records are illustrative demo data saved in this browser only.</p>
  </div>;
}

export function AchievementsPage() {
  usePageMeta("Your achievements", "A celebratory overview of learning milestones in the EduNova student demo workspace.");
  const { enrolledCourseIds, completedLessons, quizResults } = useApp();
  const completed = courses.filter((course) => enrolledCourseIds.includes(course.id) && getCourseProgress(course, completedLessons) === 100).length;
  const achievements = [
    { title: "First steps", detail: "Enrolled in your first course", icon: GraduationCap, done: enrolledCourseIds.length > 0, date: "A lovely beginning" },
    { title: "Showing up", detail: "Visited your learning space", icon: Flame, done: true, date: "7 day streak" },
    { title: "Course finisher", detail: "Complete a full course", icon: Award, done: completed > 0, date: `${completed} completed` },
    { title: "Curious mind", detail: "Try a knowledge check", icon: CheckCircle2, done: Object.keys(quizResults).length > 0, date: `${Object.keys(quizResults).length} quizzes taken` },
    { title: "Path finder", detail: "Choose a learning roadmap", icon: Sparkles, done: true, date: "Path selected" },
    { title: "Practice makes", detail: "Submit a course assignment", icon: FileText, done: false, date: "One step away" },
  ];
  return <div className="student-page achievements-page"><div className="student-page-heading"><div><Eyebrow>Progress worth noticing</Eyebrow><h1>Look how far you've come.</h1><p>Every milestone begins with the decision to show up.</p></div><span className="achievement-count"><Trophy size={17} /> {achievements.filter((item) => item.done).length} / {achievements.length} milestones</span></div><div className="achievement-summary"><div><span className="achievement-sparkle"><Sparkles size={20} /></span><div><strong>Your learning is adding up.</strong><p>You have completed {completed} courses and started {enrolledCourseIds.length} learning experiences.</p></div><Link to="/my-courses" className="text-link">See my courses <ArrowRight size={14} /></Link></div></div><div className="achievement-grid">{achievements.map((achievement, index) => { const Icon = achievement.icon; return <article className={`achievement-item ${achievement.done ? "achievement-earned" : "achievement-locked"}`} key={achievement.title}><span className="achievement-icon"><Icon size={21} /></span><div className="achievement-item-copy"><span className="achievement-ordinal">MILESTONE 0{index + 1}</span><h3>{achievement.title}</h3><p>{achievement.detail}</p><small>{achievement.done ? achievement.date : "Keep learning to unlock"}</small></div>{achievement.done ? <CheckCircle2 size={16} className="achievement-check" /> : <LockKeyhole size={16} className="achievement-lock" />}</article>; })}</div><p className="local-data-notice"><LockKeyhole size={14} /> Achievement rules and progress are frontend demo content.</p></div>;
}

export function SettingsPage() {
  usePageMeta("Student settings", "Manage local student profile, theme, language, notifications, learning preferences, and demo data.");
  const { profile, preferences, updateProfile, updatePreference, theme, setTheme, resetDemo, notify } = useApp();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [avatarIndex, setAvatarIndex] = useState(0);
  const handlePasswordDemo = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!password || password !== confirmPassword) { setPasswordMessage("Enter matching demo password values."); return; }
    setPasswordMessage("Password interface checked. No password was changed or stored.");
    setPassword(""); setConfirmPassword("");
  };
  const sampleAvatars = [
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=180&q=85",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=180&q=85",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=180&q=85",
    "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=180&q=85",
  ];
  return <div className="student-page settings-page"><div className="student-page-heading"><div><Eyebrow>Your space, your way</Eyebrow><h1>Settings.</h1><p>Make this learning space feel a little more like yours.</p></div><span className="settings-local-tag"><LockKeyhole size={14} /> Saved in this browser</span></div>
    <section className="settings-section"><div className="settings-section-heading"><span className="settings-section-icon"><UserRound size={17} /></span><div><h2>Profile details</h2><p>Edit the sample student profile shown across your workspace.</p></div></div><div className="profile-settings-content"><div className="profile-avatar-editor"><img src={profile.avatar} alt={`${profile.name} profile`} /><button type="button" className="btn btn-outline btn-sm" onClick={() => { const next = (avatarIndex + 1) % sampleAvatars.length; setAvatarIndex(next); updateProfile("avatar", sampleAvatars[next] ?? sampleAvatars[0] ?? ""); notify("Sample profile portrait updated.", "info"); }}>Choose sample portrait</button><small>Portrait choices are stock photo demo content.</small></div><div className="settings-fields"><label>Full name<input value={profile.name} onChange={(event) => updateProfile("name", event.target.value)} /></label><label>Email address<input type="email" value={profile.email} onChange={(event) => updateProfile("email", event.target.value)} /></label></div></div></section>
    <section className="settings-section"><div className="settings-section-heading"><span className="settings-section-icon"><Sun size={17} /></span><div><h2>Appearance</h2><p>Choose the theme that feels most comfortable.</p></div></div><div className="theme-options"><button type="button" aria-pressed={theme === "light"} className={theme === "light" ? "theme-option theme-option-active" : "theme-option"} onClick={() => setTheme("light")}><span className="theme-preview theme-preview-light"><i /><i /><i /></span><span><strong>Light mode</strong><small>Bright, calm, and open</small></span>{theme === "light" && <CheckCircle2 size={17} />}</button><button type="button" aria-pressed={theme === "dark"} className={theme === "dark" ? "theme-option theme-option-active" : "theme-option"} onClick={() => setTheme("dark")}><span className="theme-preview theme-preview-dark"><i /><i /><i /></span><span><strong>Dark mode</strong><small>Quiet on the eyes</small></span>{theme === "dark" && <CheckCircle2 size={17} />}</button></div></section>
    <section className="settings-section"><div className="settings-section-heading"><span className="settings-section-icon"><Globe2 size={17} /></span><div><h2>Learning preferences</h2><p>Shape the small details of your learning routine.</p></div></div><div className="settings-pref-row"><label htmlFor="language-pref"><strong>Language</strong><small>Choose your preferred interface language.</small></label><select id="language-pref" value={preferences.language} onChange={(event) => updatePreference("language", event.target.value)}><option>English</option><option>French</option><option>Spanish</option><option>German</option><option>Japanese</option></select></div><div className="settings-pref-row"><label htmlFor="weekly-goal"><strong>Weekly learning goal</strong><small>Set a realistic intention for this week.</small></label><select id="weekly-goal" value={preferences.weeklyGoal} onChange={(event) => updatePreference("weeklyGoal", Number(event.target.value))}><option value={2}>2 hours / week</option><option value={5}>5 hours / week</option><option value={8}>8 hours / week</option><option value={12}>12 hours / week</option></select></div></section>
    <section className="settings-section"><div className="settings-section-heading"><span className="settings-section-icon"><CheckCircle2 size={17} /></span><div><h2>Notifications</h2><p>Choose which learning reminders are enabled in this demo.</p></div></div><PreferenceToggle title="Weekly learning note" detail="A short reminder to check in with your learning goals." checked={preferences.weeklyDigest} onChange={(value) => updatePreference("weeklyDigest", value)} /><PreferenceToggle title="Course updates" detail="Sample alerts when a course lesson or resource is updated." checked={preferences.courseReminders} onChange={(value) => updatePreference("courseReminders", value)} /><PreferenceToggle title="Lesson reminder" detail="A gentle nudge to return to your active course." checked={preferences.lessonReminder} onChange={(value) => updatePreference("lessonReminder", value)} /></section>
    <section className="settings-section"><div className="settings-section-heading"><span className="settings-section-icon"><LockKeyhole size={17} /></span><div><h2>Password interface</h2><p>This visual demo does not connect to authentication or change a password.</p></div></div><form className="password-demo-form" onSubmit={handlePasswordDemo}><label>New demo password<input type="password" minLength={4} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter any 4+ characters" /></label><label>Confirm demo password<input type="password" minLength={4} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Confirm the value" /></label><Button type="submit" variant="outline" size="sm">Check demo fields</Button>{passwordMessage && <p className="password-demo-message">{passwordMessage}</p>}</form></section>
    <section className="settings-reset-section"><div><Eyebrow>Start fresh</Eyebrow><h2>Reset your demo learning data.</h2><p>Restore the sample enrollments, saved courses, lessons, preferences, and quiz results for this browser.</p></div><Button variant="outline" onClick={resetDemo} icon={<RotateCcw size={15} />}>Reset demo progress</Button></section>
    <p className="local-data-notice"><LockKeyhole size={14} /> No password, payment, or account is stored. Demo preferences are kept in localStorage on this device only.</p>
  </div>;
}

function PreferenceToggle({ title, detail, checked, onChange }: { title: string; detail: string; checked: boolean; onChange: (value: boolean) => void }) {
  return <div className="preference-toggle-row"><div><strong>{title}</strong><small>{detail}</small></div><button type="button" className={`switch-control ${checked ? "switch-on" : ""}`} role="switch" aria-checked={checked} aria-label={title} onClick={() => onChange(!checked)}><span /></button></div>;
}
