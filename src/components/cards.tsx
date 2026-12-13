import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Bookmark, BriefcaseBusiness, Camera, ChartNoAxesCombined, Code2, Palette, PenTool, Sparkles, Star, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import type { Course } from "../data/catalog";
import { getCourseProgress } from "../data/catalog";
import type { Instructor } from "../data/content";
import { useApp } from "../context/AppContext";
import { Button, LinkButton, ProgressBar } from "./common";

const categoryIcons = {
  code: Code2,
  design: PenTool,
  palette: Palette,
  briefcase: BriefcaseBusiness,
  trend: TrendingUp,
  chart: ChartNoAxesCombined,
  brain: Sparkles,
  camera: Camera,
};

export function CategoryCard({ category }: { category: { name: string; icon: string; count: number; color: string } }) {
  const Icon = categoryIcons[category.icon as keyof typeof categoryIcons] ?? Sparkles;
  return (
    <Link className="category-card" to={`/courses?category=${encodeURIComponent(category.name)}`}>
      <span className={`category-icon category-${category.color}`}><Icon size={21} strokeWidth={1.8} /></span>
      <span className="category-card-copy"><strong>{category.name}</strong><small>{instructorCoursesForCategory(category.name)} courses</small></span>
      <ArrowRight size={16} className="category-arrow" />
    </Link>
  );
}

export function CourseCard({ course, list = false }: { course: Course; list?: boolean }) {
  const { enrolledCourseIds, bookmarks, completedLessons, enroll, toggleBookmark, notify } = useApp();
  const reducedMotion = useReducedMotion();
  const instructor = instructorsForCard(course.instructorId);
  const isEnrolled = enrolledCourseIds.includes(course.id);
  const saved = bookmarks.includes(course.id);
  const progress = getCourseProgress(course, completedLessons);

  const onEnroll = () => {
    enroll(course.id);
    notify(isEnrolled ? `Opening ${course.title}.` : `You are enrolled in ${course.title}.`);
  };

  return (
    <motion.article
      className={`course-card ${list ? "course-card-list" : ""}`}
      whileHover={reducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.22 }}
    >
      <div className="course-image-wrap">
        <Link to={`/courses/${course.id}`} aria-label={`View ${course.title}`}>
          <img className="course-image" src={course.image} alt={`${course.category} course: ${course.title}`} loading="lazy" />
        </Link>
        {course.popular && <span className="course-image-label">Popular</span>}
        <button
          className={`bookmark-button ${saved ? "is-saved" : ""}`}
          type="button"
          aria-label={saved ? `Remove ${course.title} from bookmarks` : `Bookmark ${course.title}`}
          aria-pressed={saved}
          onClick={() => {
            toggleBookmark(course.id);
            notify(saved ? "Removed from your saved courses." : "Added to your saved courses.", "info");
          }}
        >
          <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="course-card-content">
        <div className="course-kicker"><span>{course.category}</span><span>{course.level}</span></div>
        <Link to={`/courses/${course.id}`} className="course-title-link"><h3>{course.title}</h3></Link>
        <p className="course-instructor">with {instructor?.name ?? "EduNova instructor"}</p>
        {isEnrolled && <ProgressBar value={progress} compact label="Your progress" />}
        <div className="course-meta-row">
          <span className="rating"><Star size={14} fill="currentColor" /> {course.rating.toFixed(1)} <small>({course.reviews})</small></span>
          <span>{course.duration}</span>
          <span>{course.lessonCount} lessons</span>
        </div>
        <div className="course-card-footer">
          <div className="course-price">
            {course.price === 0 ? <strong>Free</strong> : <><strong>${course.price}</strong><del>${course.oldPrice}</del></>}
          </div>
          {isEnrolled ? (
            <LinkButton to={`/learn/${course.id}`} variant="soft" size="sm" icon={<ArrowRight size={15} />}>Continue</LinkButton>
          ) : (
            <Button variant="primary" size="sm" icon={<ArrowRight size={15} />} onClick={onEnroll}>Enroll</Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function instructorsForCard(instructorId: string) {
  return instructorCache.find((person) => person.id === instructorId);
}

import { instructors as instructorCache } from "../data/content";

export function InstructorCard({ instructor }: { instructor: Instructor }) {
  const reducedMotion = useReducedMotion();
  const instructorCourses = instructorCache.length ? instructorCoursesFor(instructor.id) : [];
  return (
    <motion.article
      className="instructor-card"
      whileHover={reducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.22 }}
    >
      <Link to={`/instructors/${instructor.id}`} className="instructor-photo-link" aria-label={`View ${instructor.name}'s profile`}>
        <img src={instructor.image} alt={instructor.name} className="instructor-photo" loading="lazy" />
      </Link>
      <div className="instructor-card-copy">
        <div className="instructor-rating"><Star size={14} fill="currentColor" /> {instructor.rating.toFixed(1)}</div>
        <Link to={`/instructors/${instructor.id}`}><h3>{instructor.name}</h3></Link>
        <p>{instructor.role}</p>
        <div className="instructor-card-meta"><span>{instructorCourses.length} courses</span><span>{(instructor.students / 1000).toFixed(1)}k learners</span></div>
      </div>
    </motion.article>
  );
}

function instructorCoursesFor(instructorId: string) {
  return courseCache.filter((course) => course.instructorId === instructorId);
}

function instructorCoursesForCategory(category: string) {
  return courseCache.filter((course) => course.category === category).length;
}

import { courses as courseCache } from "../data/catalog";

export function CourseRow({ course }: { course: Course }) {
  const { enrolledCourseIds, completedLessons } = useApp();
  const progress = getCourseProgress(course, completedLessons);
  const enrolled = enrolledCourseIds.includes(course.id);
  return (
    <article className="course-row">
      <Link to={`/courses/${course.id}`} className="course-row-image"><img src={course.image} alt="" loading="lazy" /></Link>
      <div className="course-row-main">
        <span className="course-row-category">{course.category}</span>
        <Link to={`/courses/${course.id}`}><h3>{course.title}</h3></Link>
        <p>{course.subtitle}</p>
        <ProgressBar value={progress} label={enrolled ? "Course progress" : "Not started"} />
      </div>
      <div className="course-row-action">
        {enrolled ? <LinkButton to={`/learn/${course.id}`} variant="soft" size="sm">Continue learning</LinkButton> : <LinkButton to={`/courses/${course.id}`} variant="outline" size="sm">Explore course</LinkButton>}
      </div>
    </article>
  );
}
