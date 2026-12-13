import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { NavLink, Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Award, BookOpen, Bookmark, ChevronDown, CircleHelp, GraduationCap, LayoutDashboard, Menu, MessageCircle, Search, Settings, X, Bell, Map, ClipboardList, Trophy } from "lucide-react";
import { useApp } from "../context/AppContext";
import { courses, getCourseProgress } from "../data/catalog";
import { ThemeToggle, ToastNotifications } from "./common";
import { CommandPalette } from "./CommandPalette";

const publicLinks = [
  { label: "Home", to: "/" },
  { label: "Explore courses", to: "/courses" },
  { label: "Categories", to: "/categories" },
  { label: "Instructors", to: "/instructors" },
  { label: "About", to: "/about" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={`brand-mark ${light ? "brand-mark-light" : ""}`} aria-label="EduNova home">
      <span className="brand-symbol" aria-hidden="true"><BookOpen size={19} strokeWidth={2.5} /></span>
      <span>EduNova</span>
    </Link>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notificationsRead, setNotificationsRead] = useState(false);
  const { profile, enrolledCourseIds, completedLessons, assignmentSubmissions } = useApp();
  const activeCourse = courses.find((course) => enrolledCourseIds.includes(course.id) && getCourseProgress(course, completedLessons) < 100)
    ?? courses.find((course) => enrolledCourseIds.includes(course.id));
  const activeProgress = activeCourse ? getCourseProgress(activeCourse, completedLessons) : 0;
  const submittedCount = Object.keys(assignmentSubmissions).length;

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping = target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || target?.tagName === "SELECT" || Boolean(target?.isContentEditable);
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen(true);
      } else if (event.key === "/" && !isTyping) {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <>
    <header className="site-header">
      <div className="header-inner page-container">
        <BrandMark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {publicLinks.map((item) => (
            <NavLink key={item.label} to={item.to} end={item.label === "Home"} className={({ isActive }) => `${isActive ? "nav-active" : ""} ${item.label === "Categories" ? "nav-category-link" : ""}`}>
              {item.label}
              {item.label === "Categories" && <ChevronDown size={13} aria-hidden="true" />}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <button className="header-search-button" type="button" aria-label="Search EduNova. Shortcut: Command or Control plus K" aria-haspopup="dialog" onClick={() => setPaletteOpen(true)}>
            <Search size={16} aria-hidden="true" />
            <span>Search</span>
            <kbd>Ctrl K</kbd>
          </button>
          <button className="icon-button header-search-compact" type="button" aria-label="Search EduNova" aria-haspopup="dialog" onClick={() => setPaletteOpen(true)}>
            <Search size={18} />
          </button>
          <div className="notification-wrap">
            <button className="icon-button notification-trigger" type="button" aria-label={notificationsRead ? "Notifications" : "Notifications, 3 unread"} aria-expanded={notificationsOpen} onClick={() => setNotificationsOpen((open) => !open)}>
              <Bell size={18} />{!notificationsRead && <span className="notification-dot" />}
            </button>
            {notificationsOpen && (
              <div className="notification-popover">
                <div className="popover-heading"><strong>{notificationsRead ? "You're all caught up" : "A little nudge for today"}</strong><button type="button" aria-label="Close notifications" onClick={() => setNotificationsOpen(false)}><X size={15} /></button></div>
                {activeCourse ? (
                  <Link to={`/learn/${activeCourse.id}`} onClick={() => { setNotificationsOpen(false); setNotificationsRead(true); }}>
                    <span className="notice-icon"><Trophy size={15} /></span>
                    <span><strong>Continue: {activeCourse.title}</strong><small>{activeProgress}% complete / {activeCourse.lessonCount - (completedLessons[activeCourse.id]?.length ?? 0)} lessons left</small></span>
                  </Link>
                ) : (
                  <Link to="/courses" onClick={() => { setNotificationsOpen(false); setNotificationsRead(true); }}>
                    <span className="notice-icon"><Trophy size={15} /></span>
                    <span><strong>Find your first course</strong><small>Your learning space is ready when you are.</small></span>
                  </Link>
                )}
                <Link to="/assignments" onClick={() => { setNotificationsOpen(false); setNotificationsRead(true); }}>
                  <span className="notice-icon notice-icon-peach"><ClipboardList size={15} /></span>
                  <span><strong>{submittedCount > 0 ? `${submittedCount} practice submission${submittedCount === 1 ? "" : "s"} saved` : "A practice prompt is waiting"}</strong><small>Keep your ideas moving forward in this browser.</small></span>
                </Link>
                <Link to="/quizzes" onClick={() => { setNotificationsOpen(false); setNotificationsRead(true); }}>
                  <span className="notice-icon notice-icon-mint"><CircleHelp size={15} /></span>
                  <span><strong>Ready for a quick knowledge check?</strong><small>Short quizzes with immediate explanations.</small></span>
                </Link>
                <div className="popover-footer">
                  <button type="button" onClick={() => setNotificationsRead(true)} disabled={notificationsRead}>{notificationsRead ? "All caught up" : "Mark as read"}</button>
                  <Link to="/dashboard" onClick={() => setNotificationsOpen(false)}>Open dashboard <ArrowRight size={13} /></Link>
                </div>
              </div>
            )}
          </div>
          <ThemeToggle compact />
          <Link to="/courses" className="header-get-started">Get started <ArrowRight size={14} /></Link>
          <Link to="/dashboard" className="header-profile" aria-label={`Open ${profile.name}'s learning dashboard`}>
            <img src={profile.avatar} alt="" />
            <span>Login demo</span>
          </Link>
          <button className="icon-button mobile-menu-trigger" type="button" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
            <button className="mobile-nav-search" type="button" onClick={() => { setMobileOpen(false); setPaletteOpen(true); }}><Search size={15} /> Search courses, instructors, and ideas</button>
            {publicLinks.map((item) => <Link to={item.to} key={item.label} onClick={() => setMobileOpen(false)}>{item.label}<ArrowRight size={15} /></Link>)}
            <Link to="/dashboard" onClick={() => setMobileOpen(false)}>Login demo / student dashboard<ArrowRight size={15} /></Link>
            <Link to="/courses" onClick={() => setMobileOpen(false)}>Get started<ArrowRight size={15} /></Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
    <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}

const footerLinks = [
  { label: "Explore courses", to: "/courses" },
  { label: "Browse categories", to: "/categories" },
  { label: "Our instructors", to: "/instructors" },
  { label: "Learning paths", to: "/learning-paths" },
  { label: "Pricing", to: "/pricing" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { notify } = useApp();

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    notify("You're on the EduNova notes list (demo only).", "info");
  };

  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <BrandMark light />
            <p>Learn today. Lead tomorrow.<br />A more human way to build skills for what comes next.</p>
            <div className="footer-socials" aria-label="Social links">
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="EduNova on LinkedIn">in</a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="EduNova on Instagram">ig</a>
              <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="EduNova on YouTube">yt</a>
            </div>
          </div>
          <div className="footer-links-column"><h3>Explore</h3>{footerLinks.map((link) => <Link to={link.to} key={link.label}>{link.label}</Link>)}</div>
          <div className="footer-links-column"><h3>EduNova</h3><Link to="/about">About us</Link><Link to="/blog">Journal</Link><Link to="/contact">Contact</Link><Link to="/settings">Preferences</Link></div>
          <div className="footer-newsletter">
            <h3>A little inspiration, occasionally.</h3>
            <p>Thoughtful learning notes, new courses, and ideas worth keeping.</p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <label className="sr-only" htmlFor="footer-email">Email address</label>
              <input id="footer-email" type="email" required placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} />
              <button type="submit" aria-label="Subscribe to the newsletter">{subscribed ? <span>Joined</span> : <ArrowRight size={17} />}</button>
            </form>
            <small>This frontend demo does not send or store newsletter signups.</small>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Copyright {new Date().getFullYear()} EduNova. A PixelCoderStudio demo template.</span>
          <span>Designed by PixelCoderStudio at WEBMART.</span>
          <span>Progress stays on this device.</span>
        </div>
      </div>
    </footer>
  );
}

const dashboardLinks = [
  { label: "Overview", to: "/dashboard", icon: LayoutDashboard, end: true },
  { label: "My courses", to: "/my-courses", icon: BookOpen },
  { label: "Learning path", to: "/learning-paths", icon: Map },
  { label: "Assignments", to: "/assignments", icon: ClipboardList },
  { label: "Quizzes", to: "/quizzes", icon: CircleHelp },
  { label: "Certificates", to: "/certificates", icon: Award },
  { label: "Bookmarks", to: "/bookmarks", icon: Bookmark },
  { label: "Achievements", to: "/achievements", icon: Trophy },
  { label: "Settings", to: "/settings", icon: Settings },
];

export function DashboardLayout({ children, title = "Your learning" }: { children: ReactNode; title?: string }) {
  const { profile } = useApp();
  const reducedMotion = useReducedMotion();
  return (
    <div className="dashboard-layout page-container">
      <motion.aside className="dashboard-sidebar" aria-label="Student dashboard navigation" initial={reducedMotion ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, ease: "easeOut" }}>
        <div className="sidebar-user">
          <img src={profile.avatar} alt="" />
          <div><strong>{profile.name}</strong><small>Student workspace</small></div>
          <ChevronDown size={15} />
        </div>
        <span className="sidebar-label">LEARNING SPACE</span>
        <nav className="dashboard-nav">
          {dashboardLinks.map(({ label, to, icon: Icon, end }) => (
            <NavLink to={to} end={end} key={label} className={({ isActive }) => `dashboard-nav-link ${isActive ? "dashboard-nav-active" : ""}`}>
              <Icon size={17} strokeWidth={1.8} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-note">
          <span className="sidebar-note-icon"><GraduationCap size={17} /></span>
          <strong>A little progress adds up.</strong>
          <p>Keep your learning streak going, one lesson at a time.</p>
          <Link to="/courses">Find a new course <ArrowRight size={14} /></Link>
        </div>
        <Link className="sidebar-help" to="/contact"><MessageCircle size={16} /> Need a hand?</Link>
      </motion.aside>
      <div className="dashboard-main">
        <div className="dashboard-mobile-title">
          <span>{title}</span><Link to="/settings" aria-label="Settings"><Settings size={17} /></Link>
        </div>
        {children}
      </div>
    </div>
  );
}

export function AppChrome({ children }: { children: ReactNode }) {
  return (
    <div className="app-chrome">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navbar />
      <main className="page-main" id="main-content" tabIndex={-1}>{children}</main>
      <Footer />
      <ToastNotifications />
    </div>
  );
}
