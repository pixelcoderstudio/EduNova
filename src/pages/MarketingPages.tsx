import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Award, BookOpen, BriefcaseBusiness, Camera, ChartNoAxesCombined, Check, ChevronDown, ChevronLeft, ChevronRight, Clock3, Code2, Compass, Globe2, GraduationCap, Heart, Lightbulb, LockKeyhole, Mail, MapPin, MessageCircle, Palette, PenTool, Play, Search, Share2, ShieldCheck, Sparkles, Star, Target, TrendingUp, Users, X } from "lucide-react";
import { CourseCard, CategoryCard, InstructorCard } from "../components/cards";
import { Button, Breadcrumb, EmptyState, Eyebrow, LinkButton, PageIntro, ProgressBar, Reveal, SectionHeading } from "../components/common";
import { Modal } from "../components/Modal";
import { useApp } from "../context/AppContext";
import { categories, courses, getCourseProgress } from "../data/catalog";
import { articles, faqItems, getInstructorCourses, instructors, plans, testimonials, type Article } from "../data/content";
import { usePageMeta } from "../utils/usePageMeta";

import heroVisual from "../assets/edunova-hero.jpg";

const money = (amount: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);

export function HomePage() {
  usePageMeta("Learn Today. Lead Tomorrow.", "Discover expert-led courses and build the skills you need to shape your future with EduNova.");
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterJoined, setNewsletterJoined] = useState(false);
  const [activeStory, setActiveStory] = useState(0);
  const { notify, completedLessons, enrolledCourseIds } = useApp();
  const featuredCourses = courses.filter((course) => course.popular).slice(0, 4);
  const bestSellers = [...courses].sort((a, b) => b.students - a.students).slice(4, 8);
  const heroCourse = courses[0];
  const heroProgress = heroCourse ? getCourseProgress(heroCourse, completedLessons) : 0;
  const heroEnrolled = Boolean(heroCourse && enrolledCourseIds.includes(heroCourse.id));

  const searchCourses = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate(`/courses${query.trim() ? `?search=${encodeURIComponent(query.trim())}` : ""}`);
  };

  const joinNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterJoined(true);
    notify("Thanks for joining the EduNova notes list (demo only).", "info");
  };

  return (
    <>
      <section className="hero-section">
        <div className="hero-art" aria-hidden="true"><img src={heroVisual} alt="" /></div>
        <div className="hero-grid page-container">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <div className="hero-wordmark"><span><BookOpen size={18} /></span><strong>EduNova</strong><small>Learn today. Lead tomorrow.</small></div>
            <h1>Unlock your potential <span>through learning.</span></h1>
            <p>Learn new skills, discover your passion and build the future you want with expert-led courses.</p>
            <form className="hero-search" onSubmit={searchCourses} role="search">
              <Search size={18} aria-hidden="true" />
              <label className="sr-only" htmlFor="hero-course-search">Search courses or skills</label>
              <input id="hero-course-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="What would you love to learn?" />
              <button type="submit" aria-label="Search courses"><ArrowRight size={17} /></button>
            </form>
            <div className="hero-suggestions" aria-label="Popular searches">
              <span>Popular</span>
              {["React", "UI/UX Design", "Artificial Intelligence", "Data Science"].map((topic) => (
                <Link key={topic} to={`/courses?search=${encodeURIComponent(topic)}`}>{topic}</Link>
              ))}
            </div>
            <div className="hero-actions">
              <LinkButton to="/courses" size="lg" icon={<ArrowRight size={16} />}>Explore courses</LinkButton>
              <LinkButton to="/about" variant="outline" size="lg">Join our community</LinkButton>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack" aria-hidden="true">
                {testimonials.map((person) => <img key={person.name} src={person.image} alt="" />)}
              </div>
              <div><strong>5,100+ learners</strong><span>building what comes next</span></div>
              <span className="hero-proof-rating"><Star size={13} fill="currentColor" /> 4.9/5</span>
            </div>
          </motion.div>
        </div>
        {heroCourse && (
          <div className="hero-floats page-container">
            <motion.div className="hero-float-card" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
              <div className="hero-float-head"><span><Sparkles size={12} /> A little momentum</span><span className="hero-float-tag">Featured</span></div>
              <Link to={`/courses/${heroCourse.id}`} className="hero-float-course">
                <img src={heroCourse.image} alt="" />
                <span><strong>{heroCourse.title}</strong><small>{heroCourse.lessonCount} lessons / {heroCourse.level}</small></span>
              </Link>
              <div className="hero-float-progress">
                <div><span>Course progress</span><strong>{heroEnrolled ? `${heroProgress}%` : "New"}</strong></div>
                <i><b style={{ width: `${heroEnrolled ? Math.max(heroProgress, 5) : 0}%` }} /></i>
              </div>
              <Link className="hero-float-link" to={heroEnrolled ? `/learn/${heroCourse.id}` : `/courses/${heroCourse.id}`}>
                {heroEnrolled ? "Pick up where you left off" : "Start this course"} <ArrowRight size={13} />
              </Link>
            </motion.div>
            <motion.span className="hero-float-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.5 }}>
              <Sparkles size={13} /> Learn today. Lead tomorrow.
            </motion.span>
          </div>
        )}
        <div className="hero-caption page-container"><span>Skills for the life you're building.</span><span>01 / LEARN WITH INTENTION</span></div>
      </section>

      <section className="section-block page-container">
        <Reveal><SectionHeading eyebrow="Find your direction" title="A good place to begin." description="Explore a subject you love, or follow a new question somewhere unexpected." action={<LinkButton to="/courses" variant="outline" size="sm" icon={<ArrowRight size={15} />}>All categories</LinkButton>} /></Reveal>
        <div className="category-grid">
          {categories.map((category, index) => <Reveal key={category.name} delay={index * 0.035}><CategoryCard category={category} /></Reveal>)}
        </div>
      </section>

      <section className="trust-strip page-container" aria-label="EduNova learning community">
        <div><strong>6,400+</strong><span>learner success stories</span></div>
        <div><strong>54k+</strong><span>hours spent creating</span></div>
        <div><strong>124</strong><span>expert-led courses</span></div>
        <p>Curiosity moves us forward.<br /><span>Find your next beginning here.</span></p>
      </section>

      <section className="section-block section-tint">
        <div className="page-container">
          <Reveal><SectionHeading eyebrow="Made to move you forward" title="Popular ways to grow." description="Practical courses led by people who care about the work and the learners behind it." action={<LinkButton to="/courses" variant="outline" size="sm" icon={<ArrowRight size={15} />}>Explore the catalog</LinkButton>} /></Reveal>
          <div className="course-grid course-grid-four">
            {featuredCourses.map((course) => <Reveal key={course.id}><CourseCard course={course} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section-block page-container">
        <Reveal><SectionHeading eyebrow="Learner favorites" title="Good ideas, put into practice." description="A few community favorites to help you start making progress today." /></Reveal>
        <div className="course-grid course-grid-four">
          {bestSellers.map((course) => <Reveal key={course.id}><CourseCard course={course} /></Reveal>)}
        </div>
      </section>

      <section className="why-section page-container">
        <Reveal className="why-heading"><Eyebrow>Why EduNova</Eyebrow><h2>Learning should feel like an open door.</h2><p>Less noise. More useful ideas, shared by people who want to see you grow.</p><LinkButton to="/about" variant="outline" icon={<ArrowRight size={15} />}>What we believe</LinkButton></Reveal>
        <div className="why-list">
          <Reveal><div className="why-row"><span className="why-icon"><Target size={19} /></span><div><h3>Made for real momentum</h3><p>Short, focused lessons fit into your day and add up to meaningful progress.</p></div><span className="why-index">01</span></div></Reveal>
          <Reveal delay={0.08}><div className="why-row"><span className="why-icon why-icon-peach"><Lightbulb size={19} /></span><div><h3>Led by people who do the work</h3><p>Learn practical craft and honest perspective from generous practitioners.</p></div><span className="why-index">02</span></div></Reveal>
          <Reveal delay={0.16}><div className="why-row"><span className="why-icon why-icon-green"><Globe2 size={19} /></span><div><h3>A little more human</h3><p>Build skills around your goals, your pace, and the future you want to shape.</p></div><span className="why-index">03</span></div></Reveal>
        </div>
      </section>

      <section className="section-block section-dark">
        <div className="page-container how-grid">
          <Reveal><Eyebrow>How it works</Eyebrow><h2>Small steps.<br /><span>Big horizons.</span></h2><p>Pick a direction, learn by doing, and take your new skills wherever you want to go.</p><LinkButton to="/learning-paths" variant="soft" icon={<ArrowRight size={15} />}>Explore learning paths</LinkButton></Reveal>
          <div className="how-steps">
            <Reveal><div className="how-step"><span>01</span><div><h3>Find your next thing</h3><p>Choose a course or follow a curated path toward a bigger goal.</p></div><Compass size={21} /></div></Reveal>
            <Reveal delay={0.1}><div className="how-step"><span>02</span><div><h3>Learn from the people doing it</h3><p>Get the useful details, real examples, and context behind the craft.</p></div><Play size={21} /></div></Reveal>
            <Reveal delay={0.2}><div className="how-step"><span>03</span><div><h3>Make your progress visible</h3><p>Practice, track your progress, and celebrate what you have made.</p></div><Award size={21} /></div></Reveal>
          </div>
        </div>
      </section>

      <section className="section-block page-container">
        <Reveal><SectionHeading eyebrow="A generous guide makes all the difference" title="Meet your next favorite teachers." description="Experienced makers, thoughtful mentors, and lifelong learners - ready to share what they know." action={<LinkButton to="/instructors" variant="outline" size="sm" icon={<ArrowRight size={15} />}>All instructors</LinkButton>} /></Reveal>
        <div className="instructor-grid">
          {instructors.slice(0, 4).map((instructor) => <Reveal key={instructor.id}><InstructorCard instructor={instructor} /></Reveal>)}
        </div>
      </section>

      <section className="story-section section-tint">
        <div className="page-container story-grid">
          <Reveal className="story-lead"><Eyebrow>Notes from our community</Eyebrow><h2>Good learning changes how you see what's possible.</h2><p>Real people, finding new ways to do meaningful work.</p><div className="story-controls"><button type="button" aria-label="Previous story" onClick={() => setActiveStory((activeStory + testimonials.length - 1) % testimonials.length)}><ChevronLeft size={18} /></button><span>0{activeStory + 1} <i>/ 0{testimonials.length}</i></span><button type="button" aria-label="Next story" onClick={() => setActiveStory((activeStory + 1) % testimonials.length)}><ChevronRight size={18} /></button></div></Reveal>
          <motion.div className="story-quote" key={activeStory} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <span className="quote-mark">"</span><blockquote>{testimonials[activeStory]?.quote}</blockquote>
            <div className="story-person"><img src={testimonials[activeStory]?.image} alt="" /><div><strong>{testimonials[activeStory]?.name}</strong><span>{testimonials[activeStory]?.role}</span></div></div>
          </motion.div>
        </div>
      </section>

      <section className="benefit-strip page-container">
        <Reveal><div className="benefit-statement"><Eyebrow>Designed around you</Eyebrow><h2>Useful learning.<br /><span>Room to grow.</span></h2></div></Reveal>
        <div className="benefit-items">
          <Reveal><div className="benefit-item"><Check size={18} /><span>Flexible, self-paced learning</span></div></Reveal>
          <Reveal delay={0.06}><div className="benefit-item"><Check size={18} /><span>Practical projects you can share</span></div></Reveal>
          <Reveal delay={0.12}><div className="benefit-item"><Check size={18} /><span>Progress that stays in your hands</span></div></Reveal>
          <Reveal delay={0.18}><div className="benefit-item"><Check size={18} /><span>Fresh ideas from working experts</span></div></Reveal>
        </div>
      </section>

      <section className="section-block page-container">
        <Reveal><SectionHeading eyebrow="The EduNova journal" title="Ideas for the curious." description="Perspectives and practical notes from the people who make learning worth returning to." action={<LinkButton to="/blog" variant="outline" size="sm" icon={<ArrowRight size={15} />}>Read the journal</LinkButton>} /></Reveal>
        <div className="article-grid">
          {articles.slice(0, 3).map((article) => <Reveal key={article.id}><ArticleTeaser article={article} /></Reveal>)}
        </div>
      </section>

      <section className="newsletter-section" id="newsletter">
        <div className="page-container newsletter-inner">
          <Reveal><Eyebrow>Good things, now and then</Eyebrow><h2>Make room for what's next.</h2><p>Thoughtful learning notes, fresh courses, and a little encouragement for the road ahead.</p></Reveal>
          <form onSubmit={joinNewsletter} className="newsletter-form newsletter-form-large">
            <label htmlFor="home-newsletter" className="sr-only">Email address</label>
            <input type="email" id="home-newsletter" required value={newsletterEmail} onChange={(event) => setNewsletterEmail(event.target.value)} placeholder="Your email address" />
            <Button type="submit" variant="dark" icon={<ArrowRight size={16} />}>{newsletterJoined ? "You're on the list" : "Keep me in the loop"}</Button>
            <small>Just the good stuff. This demo does not send or store your email.</small>
          </form>
        </div>
      </section>

      <section className="final-cta page-container">
        <Reveal><div className="final-cta-copy"><Eyebrow>Your next chapter starts here</Eyebrow><h2>Curiosity looks good on you.</h2><p>Choose a skill, find a teacher, and take the first step today.</p><LinkButton to="/courses" size="lg" icon={<ArrowRight size={16} />}>Find your next course</LinkButton></div><div className="final-cta-mark" aria-hidden="true"><GraduationCap size={92} strokeWidth={1.15} /><span>Keep<br />going.</span></div></Reveal>
      </section>
    </>
  );
}

function ArticleTeaser({ article }: { article: Article }) {
  return (
    <article className="article-teaser">
      <Link to="/blog" className="article-teaser-image"><img src={article.image} alt="" loading="lazy" /></Link>
      <div className="article-teaser-meta"><span>{article.category}</span><span>{article.readTime}</span></div>
      <Link to="/blog"><h3>{article.title}</h3></Link>
      <p>{article.excerpt}</p>
      <div className="article-author"><img src={article.authorImage} alt="" /><span>{article.author}</span><span>{article.date}</span></div>
    </article>
  );
}

export function ExploreCoursesPage() {
  usePageMeta("Explore courses", "Search 24 expert-led courses across design, technology, business, marketing, data, and more.");
  const { enrolledCourseIds, completedLessons } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "All categories");
  const [level, setLevel] = useState("Any level");
  const [price, setPrice] = useState("Any price");
  const [duration, setDuration] = useState("Any duration");
  const [rating, setRating] = useState("Any rating");
  const [instructor, setInstructor] = useState("Any instructor");
  const [sort, setSort] = useState("Popular");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const [mobileFilters, setMobileFilters] = useState(false);
  const pageSize = 8;

  useEffect(() => {
    const nextSearch = searchParams.get("search") ?? "";
    const nextCategory = searchParams.get("category") ?? "All categories";
    setSearch(nextSearch);
    setCategory(nextCategory);
  }, [searchParams]);

  const filteredCourses = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const result = courses.filter((course) => {
      const teacher = instructors.find((person) => person.id === course.instructorId)?.name ?? "";
      const matchesSearch = !normalizedSearch || `${course.title} ${course.category} ${course.subtitle} ${teacher}`.toLowerCase().includes(normalizedSearch);
      const matchesCategory = category === "All categories" || course.category === category;
      const matchesLevel = level === "Any level" || course.level === level;
      const matchesPrice = price === "Any price" || (price === "Free" ? course.price === 0 : price === "Under $50" ? course.price < 50 : price === "$50 - $100" ? course.price >= 50 && course.price <= 100 : course.price > 100);
      const hours = Number.parseFloat(course.duration);
      const matchesDuration = duration === "Any duration" || (duration === "Under 5 hours" ? hours < 5 : duration === "5 - 10 hours" ? hours >= 5 && hours <= 10 : hours > 10);
      const matchesRating = rating === "Any rating" || course.rating >= Number(rating);
      const matchesInstructor = instructor === "Any instructor" || course.instructorId === instructor;
      return matchesSearch && matchesCategory && matchesLevel && matchesPrice && matchesDuration && matchesRating && matchesInstructor;
    });
    if (sort === "Newest") result.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if (sort === "Top rated") result.sort((a, b) => b.rating - a.rating);
    if (sort === "Price: low to high") result.sort((a, b) => a.price - b.price);
    if (sort === "Popular") result.sort((a, b) => Number(b.popular) - Number(a.popular) || b.students - a.students);
    return result;
  }, [search, category, level, price, duration, rating, instructor, sort]);

  useEffect(() => setPage(1), [search, category, level, price, duration, rating, instructor, sort]);

  const clearFilters = () => {
    setSearch(""); setCategory("All categories"); setLevel("Any level"); setPrice("Any price"); setDuration("Any duration"); setRating("Any rating"); setInstructor("Any instructor"); setSearchParams({});
  };
  const clearCategory = () => { setCategory("All categories"); setSearchParams((current) => { const next = new URLSearchParams(current); next.delete("category"); return next; }); };
  const pages = Math.max(1, Math.ceil(filteredCourses.length / pageSize));
  const visibleCourses = filteredCourses.slice((page - 1) * pageSize, page * pageSize);
  const activeCount = Number(category !== "All categories") + Number(level !== "Any level") + Number(price !== "Any price") + Number(duration !== "Any duration") + Number(rating !== "Any rating") + Number(instructor !== "Any instructor") + Number(Boolean(search.trim()));
  const continueCourse = courses.find((course) => enrolledCourseIds.includes(course.id) && getCourseProgress(course, completedLessons) < 100)
    ?? courses.find((course) => enrolledCourseIds.includes(course.id));
  const continueProgress = continueCourse ? getCourseProgress(continueCourse, completedLessons) : 0;

  return (
    <>
      <PageIntro eyebrow="Explore the catalog" title="Your next skill starts here." description="Expert-led courses, useful practice, and a path that moves at your pace.">
        <div className="catalog-search-area"><Search size={17} /><input aria-label="Search courses" placeholder="Search by course, skill, or instructor" value={search} onChange={(event) => setSearch(event.target.value)} />{search ? <button type="button" aria-label="Clear search" onClick={() => setSearch("")}><X size={16} /></button> : <span className="search-hint">Search</span>}</div>
      </PageIntro>
      <section className="catalog-section page-container">
        <div className="catalog-heading-row"><div><Eyebrow>Learning, your way</Eyebrow><h2>{filteredCourses.length} courses to explore</h2><p>Thoughtfully made for real-world skills and ambitious next steps.</p></div><button type="button" className="filter-mobile-trigger" onClick={() => setMobileFilters((open) => !open)}><Search size={16} /> Filters {activeCount > 0 && <span>{activeCount}</span>}</button></div>
        {continueCourse && activeCount === 0 && (
          <div className="catalog-continue">
            <img src={continueCourse.image} alt="" />
            <div className="catalog-continue-copy">
              <span>WELCOME BACK / CONTINUE LEARNING</span>
              <strong>{continueCourse.title}</strong>
              <div className="catalog-continue-progress">
                <div className="progress-track"><motion.span initial={{ width: 0 }} animate={{ width: `${continueProgress}%` }} transition={{ duration: 0.7 }} /></div>
                <small>{continueProgress}% complete / {continueCourse.lessonCount - (completedLessons[continueCourse.id]?.length ?? 0)} lessons left</small>
              </div>
            </div>
            <LinkButton to={`/learn/${continueCourse.id}`} size="sm" icon={<ArrowRight size={14} />}>Pick up where you left off</LinkButton>
          </div>
        )}
        <div className="catalog-layout">
          <aside className={`filter-panel ${mobileFilters ? "filter-panel-open" : ""}`} aria-label="Course filters">
            <div className="filter-panel-header"><div><strong>Refine your search</strong><span>{activeCount ? `${activeCount} active` : "Find your fit"}</span></div><button type="button" onClick={clearFilters}>Clear all</button><button type="button" className="filter-mobile-close" aria-label="Close filters" onClick={() => setMobileFilters(false)}><X size={16} /></button></div>
            <FilterSelect label="Category" value={category} onChange={setCategory} options={["All categories", ...categories.map((item) => item.name)]} />
            <FilterSelect label="Difficulty" value={level} onChange={setLevel} options={["Any level", "Beginner", "Intermediate", "Advanced"]} />
            <FilterSelect label="Price" value={price} onChange={setPrice} options={["Any price", "Free", "Under $50", "$50 - $100", "Over $100"]} />
            <FilterSelect label="Duration" value={duration} onChange={setDuration} options={["Any duration", "Under 5 hours", "5 - 10 hours", "Over 10 hours"]} />
            <FilterSelect label="Rating" value={rating} onChange={setRating} options={["Any rating", "4.8", "4.9"]} />
            <FilterSelect label="Instructor" value={instructor} onChange={setInstructor} options={["Any instructor", ...instructors.map((item) => item.id)]} optionLabels={instructors.reduce<Record<string, string>>((acc, item) => ({ ...acc, [item.id]: item.name }), {})} />
            <p className="filter-note">All ratings, prices, and learner counts are sample content for this demo.</p>
          </aside>
          <div className="catalog-results">
            <div className="catalog-toolbar">
              <span>Showing <strong>{filteredCourses.length === 0 ? 0 : (page - 1) * pageSize + 1}-{Math.min(page * pageSize, filteredCourses.length)}</strong> of <strong>{filteredCourses.length}</strong></span>
              <div className="catalog-toolbar-actions">
                <label className="sort-select">Sort by <select value={sort} onChange={(event) => setSort(event.target.value)}><option>Popular</option><option>Newest</option><option>Top rated</option><option>Price: low to high</option></select><ChevronDown size={14} /></label>
                <div className="view-toggle" aria-label="Course display style"><button type="button" aria-label="Grid view" aria-pressed={view === "grid"} onClick={() => setView("grid")}><span className="grid-view-icon" /></button><button type="button" aria-label="List view" aria-pressed={view === "list"} onClick={() => setView("list")}><span className="list-view-icon" /></button></div>
              </div>
            </div>
            {activeCount > 0 && <div className="active-filters"><span>Filters</span>{search.trim() && <button type="button" onClick={() => setSearch("")}>"{search}" <X size={13} /></button>}{category !== "All categories" && <button type="button" onClick={clearCategory}>{category}<X size={13} /></button>}{level !== "Any level" && <button type="button" onClick={() => setLevel("Any level")}>{level}<X size={13} /></button>}{price !== "Any price" && <button type="button" onClick={() => setPrice("Any price")}>{price}<X size={13} /></button>}{duration !== "Any duration" && <button type="button" onClick={() => setDuration("Any duration")}>{duration}<X size={13} /></button>}{rating !== "Any rating" && <button type="button" onClick={() => setRating("Any rating")}>{rating}+ stars<X size={13} /></button>}{instructor !== "Any instructor" && <button type="button" onClick={() => setInstructor("Any instructor")}>{instructors.find((item) => item.id === instructor)?.name}<X size={13} /></button>}</div>}
            {visibleCourses.length ? <div className={`course-grid ${view === "list" ? "course-list-view" : "course-grid-catalog"}`}>{visibleCourses.map((course) => <CourseCard key={course.id} course={course} list={view === "list"} />)}</div> : <EmptyState title="No courses match just yet" description="Try a broader search or clear a filter to see more learning options." action={<Button variant="outline" onClick={clearFilters}>Clear filters</Button>} />}
            {filteredCourses.length > pageSize && <nav className="pagination" aria-label="Course pagination"><button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => { setPage((number) => Math.max(1, number - 1)); window.scrollTo({ top: 0, behavior: "smooth" }); }}><ChevronLeft size={16} /></button>{Array.from({ length: pages }, (_, index) => index + 1).map((number) => <button key={number} type="button" aria-current={page === number ? "page" : undefined} className={page === number ? "page-current" : ""} onClick={() => { setPage(number); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{number}</button>)}<button type="button" aria-label="Next page" disabled={page === pages} onClick={() => { setPage((number) => Math.min(pages, number + 1)); window.scrollTo({ top: 0, behavior: "smooth" }); }}><ChevronRight size={16} /></button></nav>}
          </div>
        </div>
      </section>
    </>
  );
}

function FilterSelect({ label, value, onChange, options, optionLabels = {} }: { label: string; value: string; onChange: (value: string) => void; options: string[]; optionLabels?: Record<string, string> }) {
  return <label className="filter-field"><span>{label}</span><select value={value} onChange={(event) => onChange(event.target.value)}>{options.map((option) => <option value={option} key={option}>{optionLabels[option] ?? option}</option>)}</select><ChevronDown size={14} /></label>;
}

const categoryMeta: Record<string, { description: string; focus: string }> = {
  "Web Development": { description: "Build for the web with modern tools, accessible structure, and creative confidence.", focus: "React, accessibility, and full-stack foundations" },
  "UI/UX Design": { description: "Shape digital products that feel clear, useful, and genuinely human.", focus: "Product thinking, research, and prototyping" },
  "Graphic Design": { description: "Make visual systems, type, and illustration that carry a brand's character.", focus: "Identity, typography, and visual craft" },
  Business: { description: "Build a thoughtful, sustainable foundation for the work you want to do.", focus: "Strategy, finance, and creative leadership" },
  Marketing: { description: "Earn attention with useful ideas, clear writing, and honest measurement.", focus: "Content, lifecycle, and sustainable growth" },
  "Data Science": { description: "Ask better questions and turn evidence into decisions people can use.", focus: "SQL, analysis, and data storytelling" },
  "Artificial Intelligence": { description: "Explore emerging tools through a practical, human-first lens.", focus: "Generative AI, product thinking, and ML basics" },
  Photography: { description: "Slow down, notice the light, and make photographs with a point of view.", focus: "Natural light, portraits, and visual stories" },
};

const categoryPageIcons = { code: Code2, design: PenTool, palette: Palette, briefcase: BriefcaseBusiness, trend: TrendingUp, chart: ChartNoAxesCombined, brain: Sparkles, camera: Camera };

export function CategoriesPage() {
  usePageMeta("Browse course categories", "Explore EduNova subjects across web development, design, business, marketing, data science, AI, and photography.");
  const totalCourses = courses.length;
  const totalLearners = courses.reduce((sum, course) => sum + course.students, 0);

  return (
    <>
      <PageIntro eyebrow="Find your direction" title="Start with a subject. Follow your curiosity." description="Eight thoughtful directions, each with expert-led courses and a clear next step. Choose the one that feels most like you.">
        <div className="category-jump" aria-label="Jump to a subject">
          {categories.map((category) => <Link key={category.name} to={`/courses?category=${encodeURIComponent(category.name)}`}>{category.name}</Link>)}
        </div>
      </PageIntro>
      <section className="categories-page page-container">
        <div className="categories-toolbar">
          <div><Eyebrow>The EduNova catalog</Eyebrow><h2>Useful skills, in a subject you care about.</h2><p>Every category combines practical lessons, real examples, and a community of curious people.</p></div>
          <div className="category-totals">
            <div><strong>{categories.length}</strong><span>subjects</span></div>
            <div><strong>{totalCourses}</strong><span>sample courses</span></div>
            <div><strong>{Math.round(totalLearners / 1000)}k</strong><span>learners</span></div>
          </div>
        </div>
        <div className="category-showcase-grid">
          {categories.map((category, index) => {
            const Icon = categoryPageIcons[category.icon as keyof typeof categoryPageIcons] ?? Sparkles;
            const categoryCourses = courses.filter((course) => course.category === category.name).slice(0, 2);
            const meta = categoryMeta[category.name];
            const learnerTotal = courses.filter((course) => course.category === category.name).reduce((sum, course) => sum + course.students, 0);
            return (
              <article className={`category-showcase category-showcase-${category.color}`} key={category.name}>
                <div className="category-showcase-top">
                  <span className="category-showcase-icon"><Icon size={21} strokeWidth={1.8} /></span>
                  <span className="category-showcase-index">{String(index + 1).padStart(2, "0")} / {category.name.toUpperCase()}</span>
                  <Link to={`/courses?category=${encodeURIComponent(category.name)}`} aria-label={`Explore ${category.name} courses`}><ArrowUpRight size={17} /></Link>
                </div>
                <h3><Link to={`/courses?category=${encodeURIComponent(category.name)}`}>{category.name}</Link></h3>
                <p>{meta?.description}</p>
                <span className="category-showcase-focus">{meta?.focus}</span>
                <div className="category-showcase-courses">
                  {categoryCourses.map((course) => (
                    <Link to={`/courses/${course.id}`} key={course.id}>
                      <img src={course.image} alt="" loading="lazy" />
                      <span><strong>{course.title}</strong><small>{course.level} / {course.duration}</small></span>
                      <span className="rating"><Star size={11} fill="currentColor" /> {course.rating.toFixed(1)}</span>
                    </Link>
                  ))}
                </div>
                <div className="category-showcase-footer">
                  <span>{courseTotalForCategory(category.name)} courses / {(learnerTotal / 1000).toFixed(1)}k learners</span>
                  <Link to={`/courses?category=${encodeURIComponent(category.name)}`}>Explore {category.name.split(" ")[0]} <ArrowRight size={13} /></Link>
                </div>
              </article>
            );
          })}
        </div>
        <div className="category-guidance">
          <div className="category-guidance-copy"><Eyebrow>Need a place to begin?</Eyebrow><h2>You don't have to know exactly where you're going.</h2><p>Start with a small course, follow a guided learning path, or meet a teacher whose work you admire.</p></div>
          <div className="category-guidance-links">
            <Link to="/courses"><span><Compass size={17} /></span><div><strong>Browse the full catalog</strong><small>All 24 courses in one place</small></div><ArrowRight size={15} /></Link>
            <Link to="/learning-paths"><span><GraduationCap size={17} /></span><div><strong>Follow a learning path</strong><small>Four roadmaps toward a bigger goal</small></div><ArrowRight size={15} /></Link>
            <Link to="/instructors"><span><Users size={17} /></span><div><strong>Meet the instructors</strong><small>Practitioners who teach with care</small></div><ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}

function courseTotalForCategory(category: string) {
  return courses.filter((course) => course.category === category).length;
}

export function CourseDetailsPage() {
  const { courseId = "" } = useParams();
  const course = courses.find((item) => item.id === courseId);
  const instructor = course ? instructors.find((item) => item.id === course.instructorId) : undefined;
  const { enroll, enrolledCourseIds, bookmarks, toggleBookmark, completedLessons, notify, recordCourseView } = useApp();
  const navigate = useNavigate();
  const [openModules, setOpenModules] = useState<string[]>([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  usePageMeta(course?.title ?? "Course not found", course?.subtitle ?? "Explore practical, expert-led learning on EduNova.");

  useEffect(() => {
    if (course) {
      setOpenModules([course.modules[0]?.id ?? ""]);
      recordCourseView(course.id);
    }
  }, [course?.id, recordCourseView]);

  if (!course) return <NotFoundPage />;
  const isEnrolled = enrolledCourseIds.includes(course.id);
  const isSaved = bookmarks.includes(course.id);
  const progress = getCourseProgress(course, completedLessons);
  const relatedCourses = courses.filter((item) => item.category === course.category && item.id !== course.id).slice(0, 3);

  const handleEnrollment = () => {
    if (!isEnrolled) {
      enroll(course.id);
      notify(`You're enrolled in ${course.title}. Your progress will stay in this browser.`);
    }
    navigate(`/learn/${course.id}`);
  };

  const toggleModule = (moduleId: string) => setOpenModules((current) => current.includes(moduleId) ? current.filter((id) => id !== moduleId) : [...current, moduleId]);

  return (
    <>
      <section className="course-detail-hero">
        <div className="page-container">
          <Breadcrumb items={[{ label: "Explore courses", to: "/courses" }, { label: course.category, to: `/courses?category=${encodeURIComponent(course.category)}` }, { label: course.title }]} />
          <div className="course-detail-intro">
            <div className="course-detail-copy">
              <div className="course-kicker detail-kicker"><span>{course.category}</span><span>{course.level}</span><span>{course.duration}</span></div>
              <h1>{course.title}</h1>
              <p>{course.subtitle}</p>
              <div className="course-detail-meta"><span className="rating"><Star size={15} fill="currentColor" /> {course.rating.toFixed(1)} <small>({course.reviews} reviews)</small></span><span><Users size={15} /> {new Intl.NumberFormat("en-US").format(course.students)} learners</span><span><BookOpen size={15} /> {course.lessonCount} lessons</span></div>
              <Link to={`/instructors/${instructor?.id ?? ""}`} className="course-teacher"><img src={instructor?.image} alt="" /><span><small>Created by</small><strong>{instructor?.name}</strong></span><ArrowUpRight size={15} /></Link>
              <div className="detail-price-row"><div><strong>{course.price === 0 ? "Free" : money(course.price)}</strong>{course.price > 0 && <><del>{money(course.oldPrice)}</del><span className="discount-label">Save {Math.round((1 - course.price / course.oldPrice) * 100)}%</span></>}</div><span>{course.price === 0 ? "Free demo enrollment" : "One-time demo price"}</span></div>
              <div className="detail-actions"><Button size="lg" icon={<ArrowRight size={16} />} onClick={handleEnrollment}>{isEnrolled ? "Continue learning" : "Enroll now"}</Button><button type="button" className={`detail-save-button ${isSaved ? "is-saved" : ""}`} aria-label={isSaved ? "Remove bookmark" : "Bookmark course"} aria-pressed={isSaved} onClick={() => { toggleBookmark(course.id); notify(isSaved ? "Removed from your saved courses." : "Course saved for later.", "info"); }}><Heart size={18} fill={isSaved ? "currentColor" : "none"} />{isSaved ? "Saved" : "Save for later"}</button><button type="button" className="detail-save-button" onClick={async () => { try { await navigator.clipboard.writeText(window.location.href); notify("Course link copied. Share it with someone curious.", "info"); } catch { notify("Copy the page address from your browser to share this course.", "info"); } }}><Share2 size={17} />Share</button></div>
              <p className="demo-note"><ShieldCheck size={14} /> Demo enrollment only. No payment is processed.</p>
              {isEnrolled && <ProgressBar value={progress} label="Your course progress" />}
            </div>
            <div className="course-detail-media">
              <img src={course.image} alt={`${course.title} course preview`} />
              <button type="button" className="media-overlay" onClick={() => setPreviewOpen(true)} aria-label="Open a preview of this course"><span><Play size={16} fill="currentColor" /></span><div><strong>Preview the learning experience</strong><small>Free lesson included</small></div></button>
              <span className="media-corner-label">EDUNOVA / 01</span>
            </div>
          </div>
        </div>
      </section>

      <section className="course-detail-body page-container">
        <div className="course-detail-main">
          <div className="detail-section"><Eyebrow>About this course</Eyebrow><h2>Make your next step a confident one.</h2><p>{course.description}</p></div>
          <div className="outcome-block"><h3>What you'll be able to do</h3><div className="outcome-grid">{course.outcomes.map((outcome) => <div className="outcome-item" key={outcome}><Check size={16} /><span>{outcome}</span></div>)}</div></div>
          <div className="curriculum-section"><div className="curriculum-heading"><div><Eyebrow>Course curriculum</Eyebrow><h2>Learn it, one clear step at a time.</h2></div><span>{course.modules.length} modules <i> / </i> {course.lessonCount} lessons</span></div>
            <div className="curriculum-accordion">{course.modules.map((module, index) => {
              const expanded = openModules.includes(module.id);
              const completed = module.lessons.filter((lesson) => completedLessons[course.id]?.includes(lesson.id)).length;
              return <section className={`curriculum-module ${expanded ? "module-expanded" : ""}`} key={module.id}><button className="curriculum-module-heading" type="button" aria-expanded={expanded} onClick={() => toggleModule(module.id)}><span className="module-number">{String(index + 1).padStart(2, "0")}</span><span className="module-title"><strong>{module.title}</strong><small>{module.lessons.length} lessons <i> / </i> {completed} completed</small></span><ChevronDown size={17} /></button>{expanded && <div className="curriculum-lessons">{module.lessons.map((lesson) => <div className="curriculum-lesson" key={lesson.id}><span className="lesson-play-icon">{completedLessons[course.id]?.includes(lesson.id) ? <Check size={13} /> : <Play size={12} />}</span><span>{lesson.title}{lesson.preview && <em>Preview</em>}</span><small>{lesson.duration}</small></div>)}</div>}</section>;
            })}</div>
          </div>
          <div className="requirements-block"><h3>Before you begin</h3><ul>{course.requirements.map((requirement) => <li key={requirement}><Check size={15} />{requirement}</li>)}</ul></div>
          <div className="reviews-section"><div className="reviews-heading"><div><Eyebrow>Student reviews</Eyebrow><h2>Built on real learning.</h2></div><div className="reviews-score"><strong>{course.rating.toFixed(1)}</strong><span><span className="rating"><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /></span><small>{course.reviews} sample reviews</small></span></div></div>
            <div className="review-quote"><span className="quote-mark">"</span><p>Clear, useful, and full of practical examples. I finished the course with a process I can return to and work I am excited to share.</p><div><strong>Jordan Ellis</strong><small>Completed learner / sample review</small></div></div>
          </div>
        </div>
        <aside className="course-detail-aside">
          <div className="aside-course-summary"><Eyebrow>Your course at a glance</Eyebrow><h3>Everything you need to get moving.</h3><div className="aside-stat"><Clock3 size={16} /><span>{course.duration} of on-demand lessons</span></div><div className="aside-stat"><BookOpen size={16} /><span>{course.lessonCount} practical lessons</span></div><div className="aside-stat"><Award size={16} /><span>Demo certificate on completion</span></div><div className="aside-stat"><LockKeyhole size={16} /><span>Lifetime access in this demo</span></div><Button className="aside-enroll" onClick={handleEnrollment} icon={<ArrowRight size={15} />}>{isEnrolled ? "Continue course" : course.price === 0 ? "Enroll for free" : `Enroll for ${money(course.price)}`}</Button><small className="aside-disclaimer">Illustrative pricing only. No charge will be made.</small></div>
          {instructor && <div className="aside-instructor"><Eyebrow>Your instructor</Eyebrow><img src={instructor.image} alt={instructor.name} /><h3>{instructor.name}</h3><p>{instructor.role}</p><span className="rating"><Star size={13} fill="currentColor" /> {instructor.rating.toFixed(1)} educator rating</span><Link to={`/instructors/${instructor.id}`} className="text-link">Meet {instructor.name.split(" ")[0]} <ArrowRight size={14} /></Link></div>}
        </aside>
      </section>

      {relatedCourses.length > 0 && <section className="section-block section-tint"><div className="page-container"><SectionHeading eyebrow="Keep the momentum" title="You might also like." action={<LinkButton to={`/courses?category=${encodeURIComponent(course.category)}`} variant="outline" size="sm">More in {course.category}</LinkButton>} /><div className="course-grid course-grid-three">{relatedCourses.map((item) => <CourseCard key={item.id} course={item} />)}</div></div></section>}
      <Modal open={previewOpen} onClose={() => setPreviewOpen(false)} title="Course preview">
        <div className="course-preview-modal">
          <div className="course-preview-art" style={{ backgroundImage: `url("${course.image}")` }}>
            <span><Play size={21} fill="currentColor" /></span>
            <small>VIDEO PLACEHOLDER / LESSON PREVIEW</small>
          </div>
          <span className="course-preview-kicker">Free preview / {course.modules[0]?.lessons[0]?.title ?? "Course orientation"}</span>
          <h3>{course.title}</h3>
          <p>{course.shortDescription}</p>
          <div className="course-preview-points">
            {course.outcomes.slice(0, 3).map((outcome) => <span key={outcome}><Check size={14} />{outcome}</span>)}
          </div>
          <div className="course-preview-meta"><span>{course.duration}</span><span>{course.level}</span><span>{course.lessonCount} lessons</span></div>
          <div className="course-preview-actions">
            <Button onClick={() => { setPreviewOpen(false); handleEnrollment(); }} icon={<ArrowRight size={15} />}>{isEnrolled ? "Continue learning" : "Enroll and start"}</Button>
            <button type="button" className="btn btn-outline btn-md" onClick={() => setPreviewOpen(false)}>Keep browsing</button>
          </div>
          <p className="demo-note"><ShieldCheck size={13} /> This preview is a replaceable video placeholder. Demo enrollment only.</p>
        </div>
      </Modal>
    </>
  );
}

export function InstructorsPage() {
  usePageMeta("Meet the instructors", "Meet thoughtful practitioners and expert educators who teach at EduNova.");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All subjects");
  const filtered = instructors.filter((instructor) => `${instructor.name} ${instructor.role} ${instructor.expertise.join(" ")}`.toLowerCase().includes(search.toLowerCase()) && (category === "All subjects" || category === instructor.category));
  return <>
    <PageIntro eyebrow="The people behind the lessons" title="Learn from people who love the work." description="Meet the practitioners, makers, and mentors who make every EduNova course feel personal." />
    <section className="directory-section page-container">
      <div className="directory-toolbar"><div><Eyebrow>Meet the community</Eyebrow><h2>{filtered.length} thoughtful teachers</h2></div><div className="directory-controls"><label className="directory-search"><Search size={16} /><input aria-label="Search instructors" placeholder="Search instructors" value={search} onChange={(event) => setSearch(event.target.value)} /></label><label className="directory-select"><span className="sr-only">Filter instructors by subject</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option>All subjects</option>{categories.map((item) => <option key={item.name}>{item.name}</option>)}</select><ChevronDown size={14} /></label></div></div>
      {filtered.length ? <div className="instructor-grid instructor-grid-directory">{filtered.map((instructor) => <InstructorCard instructor={instructor} key={instructor.id} />)}</div> : <EmptyState title="No instructors found" description="Try another name or choose a broader subject." action={<Button variant="outline" onClick={() => { setSearch(""); setCategory("All subjects"); }}>Clear search</Button>} />}
    </section>
  </>;
}

export function InstructorProfilePage() {
  const { instructorId = "" } = useParams();
  const instructor = instructors.find((item) => item.id === instructorId);
  usePageMeta(instructor?.name ?? "Instructor not found", instructor?.bio ?? "Meet the expert instructors at EduNova.");
  if (!instructor) return <NotFoundPage />;
  const instructorCourses = getInstructorCourses(instructor.id);
  return <>
    <section className="instructor-profile-hero section-tint"><div className="page-container"><Breadcrumb items={[{ label: "Instructors", to: "/instructors" }, { label: instructor.name }]} /><div className="instructor-profile-grid"><div className="profile-portrait"><img src={instructor.image} alt={instructor.name} /><span>EDUNOVA / INSTRUCTOR</span></div><div className="profile-bio"><Eyebrow>{instructor.category} / {instructor.experience} experience</Eyebrow><h1>{instructor.name}</h1><p className="profile-role">{instructor.role}</p><p>{instructor.bio} Their teaching is grounded in useful practice, honest context, and the belief that every learner brings something worth building on.</p><div className="expertise-list">{instructor.expertise.map((skill) => <span key={skill}>{skill}</span>)}</div><div className="profile-stats"><div><strong>{instructorCourses.length}</strong><span>courses</span></div><div><strong>{(instructor.students / 1000).toFixed(1)}k</strong><span>learners</span></div><div><strong>{instructor.rating.toFixed(1)}</strong><span>sample rating</span></div></div><div className="profile-links"><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14} /></a><Link to="/contact">Say hello <ArrowRight size={14} /></Link></div></div></div></div></section>
    <section className="section-block page-container"><SectionHeading eyebrow={`Learn with ${instructor.name}`} title={`Courses from ${instructor.name.split(" ")[0]}.`} description="Learn through generous instruction and practical projects." /><div className="course-grid course-grid-three">{instructorCourses.map((course) => <CourseCard key={course.id} course={course} />)}</div></section>
    <section className="instructor-quote-section page-container"><div className="instructor-quote-mark">"</div><blockquote>{instructor.quote}</blockquote><p>{instructor.name}, EduNova instructor</p></section>
    <section className="section-block section-tint"><div className="page-container testimonial-row"><Eyebrow>From a learner</Eyebrow><blockquote>"{testimonials[(Number(instructor.id.split("-")[1]) - 1) % testimonials.length]?.quote}"</blockquote><span>{testimonials[(Number(instructor.id.split("-")[1]) - 1) % testimonials.length]?.name} / Learner story</span></div></section>
  </>;
}

export function LearningPathsPage() {
  usePageMeta("Learning paths", "Choose a guided learning roadmap for frontend development, product design, marketing, or data analysis.");
  const { activePathId, setActivePath, enrolledCourseIds, completedLessons, enroll, notify } = useApp();
  const [selectedPathId, setSelectedPathId] = useState(activePathId);
  const paths = [
    { id: "frontend", title: "Frontend Developer", icon: Code2, description: "From first component to a portfolio-ready product." },
    { id: "product-design", title: "UI/UX Designer", icon: PenTool, description: "Design digital products with care and intention." },
    { id: "marketing", title: "Digital Marketer", icon: TrendingUp, description: "Grow an audience with useful ideas and a clear strategy." },
    { id: "analytics", title: "Data Analyst", icon: Globe2, description: "Turn good questions and data into better decisions." },
  ];
  const data = {
    frontend: { courses: [courses[0], courses[8], courses[16], courses[9]], milestones: ["Web foundations", "Build with React", "Ship an accessible product", "Portfolio project"], level: "Beginner to job-ready", duration: "12 weeks" },
    "product-design": { courses: [courses[1], courses[9], courses[17], courses[18]], milestones: ["Design foundations", "Research with intent", "Prototype and test", "Share your process"], level: "Beginner to intermediate", duration: "10 weeks" },
    marketing: { courses: [courses[4], courses[12], courses[20], courses[3]], milestones: ["Know your audience", "Build a content engine", "Run a useful experiment", "Measure what matters"], level: "Beginner to intermediate", duration: "8 weeks" },
    analytics: { courses: [courses[13], courses[5], courses[21], courses[11]], milestones: ["Ask better questions", "Work with data", "Build a clear dashboard", "Present a data story"], level: "Beginner to advanced", duration: "11 weeks" },
  };
  const pathData = data[selectedPathId as keyof typeof data] ?? data.frontend;
  const completedCount = pathData.courses.filter((course) => getCourseProgress(course, completedLessons) === 100).length;
  const progress = Math.round((completedCount / pathData.courses.length) * 100);
  const activeCourse = pathData.courses.find((course) => enrolledCourseIds.includes(course.id)) ?? pathData.courses[0];
  const startPath = () => {
    setActivePath(selectedPathId);
    if (activeCourse && !enrolledCourseIds.includes(activeCourse.id)) enroll(activeCourse.id);
    notify(`Your ${paths.find((path) => path.id === selectedPathId)?.title ?? "learning"} path is ready.`);
  };
  const Icon = paths.find((path) => path.id === selectedPathId)?.icon ?? Code2;
  return <>
    <PageIntro eyebrow="A little structure, a lot of possibility" title="A path from here to there." description="Curated roadmaps make it easier to turn curiosity into a goal you can keep moving toward." />
    <section className="path-section page-container">
      <div className="path-selector"><Eyebrow>Choose a direction</Eyebrow><div className="path-selector-list">{paths.map((path) => { const PathIcon = path.icon; return <button key={path.id} type="button" className={selectedPathId === path.id ? "path-choice path-choice-active" : "path-choice"} onClick={() => setSelectedPathId(path.id)}><span className="path-choice-icon"><PathIcon size={17} /></span><span><strong>{path.title}</strong><small>{path.description}</small></span><ArrowRight size={15} /></button>; })}</div><div className="path-local-note"><LockKeyhole size={15} /> Path choices are saved only in this browser.</div></div>
      <div className="path-roadmap"><div className="path-roadmap-top"><div className="path-large-icon"><Icon size={24} /></div><div><Eyebrow>Your selected path</Eyebrow><h2>{paths.find((path) => path.id === selectedPathId)?.title}</h2><p>{pathData.level} <span> / </span> {pathData.duration}</p></div><span className="path-percent">{progress}% <small>complete</small></span></div><ProgressBar value={progress} label="Path progress" />
        <div className="path-milestones">{pathData.courses.map((course, index) => {
          const enrolled = enrolledCourseIds.includes(course.id);
          const courseProgress = getCourseProgress(course, completedLessons);
          const done = courseProgress === 100;
          const unlocked = index === 0 || done || pathData.courses.slice(0, index).every((previous) => getCourseProgress(previous, completedLessons) === 100);
          return <div className={`roadmap-stage ${done ? "stage-done" : ""} ${unlocked ? "stage-unlocked" : "stage-locked"}`} key={course.id}><span className="stage-node">{done ? <Check size={15} /> : unlocked ? String(index + 1).padStart(2, "0") : <LockKeyhole size={13} />}</span><div className="stage-copy"><span className="stage-label">{index === 0 ? "START HERE" : `MILESTONE 0${index + 1}`}</span><h3>{course.title}</h3><p>{course.duration} <span> / </span> {course.lessonCount} lessons</p>{enrolled && <ProgressBar value={courseProgress} compact label="Course progress" />}{unlocked ? <Link to={enrolled ? `/learn/${course.id}` : `/courses/${course.id}`} className="text-link">{done ? "Review course" : enrolled ? "Continue learning" : "Explore course"} <ArrowRight size={14} /></Link> : <span className="locked-copy">Complete the previous milestone to unlock</span>}</div><span className="stage-state">{done ? "Complete" : unlocked ? enrolled ? `${courseProgress}%` : "Ready" : "Locked"}</span></div>;
        })}</div>
        <div className="path-recommendation"><span><Sparkles size={17} /></span><p><strong>Your next step</strong> Start with <b>{pathData.courses.find((course) => !enrolledCourseIds.includes(course.id))?.title ?? "a new course"}</b> and make your first milestone real.</p><Button variant="soft" size="sm" onClick={startPath}>Start this path <ArrowRight size={14} /></Button></div>
      </div>
    </section>
  </>;
}

export function PricingPage() {
  usePageMeta("Simple, flexible pricing", "Compare EduNova demo plans. Pricing and plan features are editable template content; payments are not processed.");
  const [yearly, setYearly] = useState(false);
  const { notify } = useApp();
  const navigate = useNavigate();
  const selectPlan = (planId: string) => {
    if (planId === "free") navigate("/courses");
    else notify("Plan selection is a frontend demo. No payment has been processed.", "info");
  };
  return <>
    <PageIntro eyebrow="Simple plans, room to grow" title="Choose the pace that fits." description="Start with a free course. Move to a plan that fits your goals whenever you're ready." />
    <section className="pricing-section page-container">
      <div className="pricing-intro"><div><Eyebrow>Flexible by design</Eyebrow><h2>Invest in the next version of you.</h2><p>All pricing and plan features are editable sample content for this frontend template.</p></div><div className="billing-switch" role="group" aria-label="Billing frequency"><button className={!yearly ? "billing-active" : ""} type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>Monthly</button><button className={yearly ? "billing-active" : ""} type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>Yearly <span>Save 20%</span></button></div></div>
      <div className="pricing-grid">{plans.map((plan) => <article key={plan.id} className={`pricing-card ${plan.id === "pro" ? "pricing-card-popular" : ""}`}>{plan.id === "pro" && <span className="popular-plan-label">A learner favorite</span>}<div className="pricing-card-top"><span className={`plan-symbol plan-${plan.id}`}><Sparkles size={17} /></span><h3>{plan.name}</h3><p>{plan.description}</p></div><div className="plan-price"><strong>${yearly ? plan.yearly : plan.monthly}</strong><span>/ month</span></div>{yearly && plan.monthly > 0 && <small className="billed-yearly">Billed annually at ${plan.yearly * 12} / demo year</small>}<Button variant={plan.id === "pro" ? "primary" : "outline"} onClick={() => selectPlan(plan.id)}>{plan.id === "free" ? "Start for free" : `Choose ${plan.name}`} <ArrowRight size={15} /></Button><div className="plan-feature-list"><span>Included with {plan.name}</span>{plan.features.map((feature) => <p key={feature}><Check size={15} />{feature}</p>)}</div></article>)}</div>
      <p className="pricing-disclaimer"><ShieldCheck size={14} /> Plan details are editable demo content. This template does not accept payments or create subscriptions.</p>
    </section>
    <section className="comparison-section section-tint"><div className="page-container"><SectionHeading eyebrow="A clearer comparison" title="More room when you need it." description="A quick look at the sample features included in each plan." /><div className="comparison-table-wrap"><table className="comparison-table"><thead><tr><th scope="col">Learning feature</th><th scope="col">Free</th><th scope="col">Pro</th><th scope="col">Premium</th></tr></thead><tbody>{["Course catalog", "Guided learning paths", "Practice assignments", "Demo certificates", "Instructor office-hour examples", "Progress saved in browser"].map((feature, index) => <tr key={feature}><th scope="row">{feature}</th><td>{index < 2 || index === 5 ? <Check size={16} /> : "-"}</td><td><Check size={16} /></td><td><Check size={16} /></td></tr>)}</tbody></table></div></div></section>
    <section className="section-block page-container"><div className="faq-layout"><div><Eyebrow>Questions, answered</Eyebrow><h2>A few useful details.</h2><p>Still wondering if EduNova is for you? Start here.</p></div><FAQAccordion /></div></section>
  </>;
}

function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return <div className="faq-list">{faqItems.map((item, index) => <section className={`faq-item ${open === index ? "faq-open" : ""}`} key={item.question}><button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}><span>{item.question}</span><ChevronDown size={17} /></button>{open === index && <p>{item.answer}</p>}</section>)}</div>;
}

export function BlogPage() {
  usePageMeta("The EduNova journal", "Ideas, practical guides, and perspectives for curious learners and creative professionals.");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All articles");
  const [page, setPage] = useState(1);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const categoriesList = ["All articles", "Learning", "Creativity", "Career growth", "Business", "Marketing", "Data & AI", "Photography"];
  const filtered = articles.filter((article) => (category === "All articles" || article.category === category) && `${article.title} ${article.excerpt} ${article.author}`.toLowerCase().includes(search.toLowerCase()));
  const pageSize = 6;
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);
  useEffect(() => setPage(1), [search, category]);
  const featured = articles[0];
  return <>
    <PageIntro eyebrow="Ideas for the curious" title="A journal for the way forward." description="Thoughtful notes on building skills, finding your craft, and doing meaningful work." />
    <section className="blog-featured page-container">
      {featured && <><div className="blog-featured-image"><img src={featured.image} alt="" /><span>FEATURED / 01</span></div><div className="blog-featured-copy"><Eyebrow>Featured story / {featured.category}</Eyebrow><h2>{featured.title}</h2><p>{featured.excerpt}</p><div className="article-author"><img src={featured.authorImage} alt="" /><span>{featured.author}</span><span>{featured.date} <i> / </i> {featured.readTime}</span></div><button type="button" className="text-link" onClick={() => setSelectedArticle(featured)}>Read the story <ArrowRight size={15} /></button></div></>}
    </section>
    <section className="blog-listing page-container">
      <div className="blog-toolbar"><div><Eyebrow>From the journal</Eyebrow><h2>Good ideas travel.</h2></div><label className="directory-search"><Search size={16} /><input placeholder="Search stories" aria-label="Search articles" value={search} onChange={(event) => setSearch(event.target.value)} /><button type="button" aria-label="Clear search" onClick={() => setSearch("")}><X size={14} /></button></label></div>
      <div className="article-category-nav" aria-label="Article categories">{categoriesList.map((item) => <button type="button" key={item} className={category === item ? "article-filter-active" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div>
      {visible.length ? <div className="article-grid article-grid-blog">{visible.map((article) => <article className="article-teaser" key={article.id}><button className="article-teaser-image article-image-button" type="button" onClick={() => setSelectedArticle(article)} aria-label={`Read ${article.title}`}><img src={article.image} alt="" loading="lazy" /></button><div className="article-teaser-meta"><span>{article.category}</span><span>{article.readTime}</span></div><button className="article-title-button" type="button" onClick={() => setSelectedArticle(article)}><h3>{article.title}</h3></button><p>{article.excerpt}</p><div className="article-author"><img src={article.authorImage} alt="" /><span>{article.author}</span><span>{article.date}</span></div></article>)}</div> : <EmptyState title="No stories found" description="Try another search term or browse all journal notes." action={<Button variant="outline" onClick={() => { setSearch(""); setCategory("All articles"); }}>Clear search</Button>} />}
      {filtered.length > pageSize && <nav className="pagination" aria-label="Article pagination"><button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => setPage((current) => current - 1)}><ChevronLeft size={16} /></button>{Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button type="button" key={number} aria-current={page === number ? "page" : undefined} className={page === number ? "page-current" : ""} onClick={() => setPage(number)}>{number}</button>)}<button type="button" aria-label="Next page" disabled={page === pageCount} onClick={() => setPage((current) => current + 1)}><ChevronRight size={16} /></button></nav>}
    </section>
    <Modal open={Boolean(selectedArticle)} onClose={() => setSelectedArticle(null)} title={selectedArticle?.title ?? "Journal story"}>{selectedArticle && <article className="article-modal-content"><img src={selectedArticle.image} alt="" /><div className="article-teaser-meta"><span>{selectedArticle.category}</span><span>{selectedArticle.date} / {selectedArticle.readTime}</span></div><p className="article-modal-lead">{selectedArticle.excerpt}</p>{selectedArticle.body.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<div className="article-author"><img src={selectedArticle.authorImage} alt="" /><span>Written by {selectedArticle.author}</span></div></article>}</Modal>
  </>;
}

export function AboutPage() {
  usePageMeta("About EduNova", "Learn about EduNova's mission to make practical, human learning available to curious people everywhere.");
  return <>
    <section className="about-hero section-tint"><div className="page-container about-hero-grid"><div><Eyebrow>Why we are here</Eyebrow><h1>Good learning changes what feels possible.</h1><p>EduNova is a learning platform for people ready to grow their skills, find their next idea, and shape a future that feels like their own.</p><LinkButton to="/courses" size="lg" icon={<ArrowRight size={16} />}>Find your next course</LinkButton></div><div className="about-hero-image"><img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1100&q=85" alt="Learners sharing ideas around a table" /><span>LEARN WITH CURIOSITY / EDUNOVA</span></div></div></section>
    <section className="about-story page-container"><div className="about-story-label"><Eyebrow>Our story</Eyebrow><span>EST. 2024<br />BUILT FOR WHAT'S NEXT</span></div><div><h2>We believe a new skill can open a door you didn't know was there.</h2><p>EduNova started with a simple question: what if online learning felt less like collecting videos and more like finding a generous guide? We bring together thoughtful courses, practical projects, and a community of people who believe growth should feel possible at every stage.</p><p>Our demo platform is a canvas for that idea. It is built to be flexible, welcoming, and practical - a space that grows with the learners who use it.</p></div></section>
    <section className="mission-section section-dark"><div className="page-container mission-grid"><div><Eyebrow>Our mission</Eyebrow><h2>Make the next step feel possible.</h2><p>We create a space where practical learning meets human encouragement, so more people can build useful skills and make meaningful progress.</p></div><div><Eyebrow>Our vision</Eyebrow><h2>A world where curiosity keeps opening doors.</h2><p>We imagine a future where learning is not a stage you pass through, but a resource you can return to throughout your life.</p></div></div></section>
    <section className="section-block page-container"><SectionHeading eyebrow="A team of curious people" title="Built by people who believe in learning." description="A small sample team for this customizable EduNova template." /><div className="team-grid">{instructors.slice(0, 4).map((person) => <div className="team-member" key={person.id}><img src={person.image} alt={person.name} /><h3>{person.name}</h3><p>{person.role}</p></div>)}</div><div className="about-stats"><div><strong>24+</strong><span>starter courses</span></div><div><strong>8</strong><span>sample instructors</span></div><div><strong>4</strong><span>guided learning paths</span></div><div><strong>1</strong><span>browser-first demo</span></div></div></section>
    <section className="philosophy-section section-tint"><div className="page-container"><SectionHeading eyebrow="How we think about learning" title="Useful, human, and built to last." /><div className="philosophy-grid"><div><span>01</span><h3>Start with curiosity</h3><p>Good learning begins with a question that matters to you.</p></div><div><span>02</span><h3>Practice in the real world</h3><p>Ideas become skills when you use them in a context that feels real.</p></div><div><span>03</span><h3>Make room for every pace</h3><p>Progress is personal. Your next step does not need to look like anyone else's.</p></div></div></div></section>
    <section className="section-block page-container about-testimonial"><Eyebrow>What learners remind us</Eyebrow><blockquote>"{testimonials[0]?.quote}"</blockquote><span>{testimonials[0]?.name} / Learner story</span></section>
    <section className="final-cta page-container"><div className="final-cta-copy"><Eyebrow>Come grow with us</Eyebrow><h2>There's room for your next idea.</h2><p>Find a course, learn from a generous expert, and see what you can make next.</p><LinkButton to="/courses" size="lg" icon={<ArrowRight size={16} />}>Start exploring</LinkButton></div><div className="final-cta-mark"><GraduationCap size={92} strokeWidth={1.15} /></div></section>
  </>;
}

export function ContactPage() {
  usePageMeta("Contact EduNova", "Get in touch with the EduNova team. The contact form is a local frontend demonstration and does not send messages.");
  const [sent, setSent] = useState(false);
  const { notify } = useApp();
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    notify("Your message is saved as a local demo only. It has not been sent.", "info");
  };
  return <>
    <PageIntro eyebrow="We are listening" title="Let's start a conversation." description="A question, a bit of feedback, or an idea for learning together - we'd love to hear it." />
    <section className="contact-section page-container">
      <div className="contact-details"><Eyebrow>Get in touch</Eyebrow><h2>People make the platform.</h2><p>Tell us what you are building, what you are learning, or what would make this experience more useful.</p><div className="contact-detail-row"><span><Mail size={17} /></span><div><strong>Email</strong><p>hello@edunova.example</p><small>Sample contact detail - replace for your project.</small></div></div><div className="contact-detail-row"><span><MapPin size={17} /></span><div><strong>Find us</strong><p>Learning everywhere, together.</p><small>EduNova is a demo brand with no physical office.</small></div></div><div className="contact-response-note"><MessageCircle size={17} /><span>Messages submitted here are not sent to a server. The form only demonstrates frontend validation and feedback.</span></div></div>
      <form className="contact-form" onSubmit={submit}>
        <div className="form-heading"><span>01 / YOUR NOTE</span><h2>What's on your mind?</h2><p>Fields marked with an asterisk are required.</p></div>
        <div className="form-two-col"><label>Full name *<input type="text" required minLength={2} placeholder="Your name" /></label><label>Email address *<input type="email" required placeholder="you@example.com" /></label></div>
        <label>Subject *<select required defaultValue=""><option value="" disabled>Choose a subject</option><option>Course question</option><option>Instructor enquiry</option><option>Partnership idea</option><option>Something else</option></select><ChevronDown size={15} /></label>
        <label>Your message *<textarea required minLength={10} rows={5} placeholder="Tell us a little more..." /></label>
        <button type="submit" className="btn btn-primary btn-lg"><span>{sent ? "Demo submitted" : "Send your note"}</span><ArrowRight size={16} /></button>
        {sent && <p className="form-success"><Check size={15} /> Thanks for reaching out. This is a local demo confirmation; your message has not been sent or stored.</p>}
      </form>
    </section>
    <section className="contact-faq section-tint"><div className="page-container faq-layout"><div><Eyebrow>A few quick answers</Eyebrow><h2>Before you write.</h2><p>Find out what is included in this demo experience.</p><Link to="/about" className="text-link">Learn about EduNova <ArrowRight size={14} /></Link></div><FAQAccordion /></div></section>
  </>;
}

export function NotFoundPage() {
  usePageMeta("Page not found", "The page you are looking for could not be found. Return to EduNova and keep learning.");
  return <section className="not-found-page page-container"><div className="not-found-graphic"><span>4</span><GraduationCap size={80} /><span>4</span></div><Eyebrow>A little detour</Eyebrow><h1>We can't find that page.</h1><p>The link may have changed, or this page is still a work in progress. Let's get you back to something useful.</p><div><LinkButton to="/" icon={<ArrowRight size={15} />}>Back to home</LinkButton><LinkButton to="/courses" variant="outline">Explore courses</LinkButton></div></section>;
}
