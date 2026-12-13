import { courses } from "./catalog";

export type Instructor = {
  id: string;
  name: string;
  role: string;
  expertise: string[];
  category: string;
  bio: string;
  experience: string;
  image: string;
  students: number;
  rating: number;
  quote: string;
};

const instructorSeeds = [
  ["Maya Chen", "Product designer & educator", "UI/UX Design", "photo-1534528741775-53994a69daeb", "Maya helps ambitious teams turn complex ideas into simple, useful digital experiences."],
  ["Ethan Brooks", "Creative developer", "Web Development", "photo-1500648767791-00dcc994a43e", "Ethan is a creative developer who makes modern web technology feel welcoming and practical."],
  ["Sofia Alvarez", "Art director & illustrator", "Graphic Design", "photo-1531123897727-8f129e1688ce", "Sofia brings a decade of brand studio experience to her generous, hands-on teaching."],
  ["Daniel Kim", "Founder & leadership coach", "Business", "photo-1506794778202-cad84cf45f1d", "Daniel has helped independent founders and growing teams build businesses with purpose."],
  ["Amara Okafor", "Growth strategist", "Marketing", "photo-1534528741775-53994a69daeb", "Amara makes thoughtful marketing feel less like a funnel and more like a conversation."],
  ["Leo Martin", "Data storyteller", "Data Science", "photo-1507003211169-0a1dd7228f2d", "Leo turns complex datasets into clear stories people can actually use to make decisions."],
  ["Nora Patel", "AI product researcher", "Artificial Intelligence", "photo-1531123897727-8f129e1688ce", "Nora explores how people and emerging technology can create more useful products together."],
  ["Oliver James", "Photographer & visual mentor", "Photography", "photo-1506794778202-cad84cf45f1d", "Oliver teaches photographers to slow down, notice the light, and find their own visual voice."],
] as const;

export const instructors: Instructor[] = instructorSeeds.map((seed, index) => {
  const [name, role, category, photo, bio] = seed;
  const id = `instructor-${index + 1}`;
  return {
    id,
    name,
    role,
    expertise: [category, index % 2 === 0 ? "Creative thinking" : "Practical workflows", "Mentorship"],
    category,
    bio,
    experience: `${8 + (index % 5)} years`,
    image: `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=640&q=85`,
    students: 4600 + index * 1780,
    rating: Number((4.8 + (index % 2) * 0.1).toFixed(1)),
    quote: [
      "Great learning gives you the confidence to ask better questions.",
      "The best way to learn is to make something real, one small step at a time.",
      "Creativity is a practice. I am here to help you find yours.",
      "Build for the life you want, not just the business you think you need.",
      "Useful marketing starts with being genuinely useful.",
      "A good data story makes the next decision feel a little clearer.",
      "Technology is most exciting when it helps people do something meaningful.",
      "Your eye gets better every time you choose to really look.",
    ][index],
  };
});

export const getInstructorCourses = (instructorId: string) =>
  courses.filter((course) => course.instructorId === instructorId);

export type Article = {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  author: string;
  authorImage: string;
  date: string;
  readTime: string;
  image: string;
  body: string[];
};

const articleSeeds = [
  ["Learning to learn: a small guide to big progress", "Learning", "The most useful skill is knowing how to keep learning. Start with curiosity, build a steady rhythm, and let small wins compound.", "Maya Chen", "photo-1534528741775-53994a69daeb", "photo-1523240795612-9a054b0db644"],
  ["A kinder way to build your creative practice", "Creativity", "A creative practice does not need to be perfect to be powerful. It just needs room to grow.", "Sofia Alvarez", "photo-1531123897727-8f129e1688ce", "photo-1513364776144-60967b0f800f"],
  ["What makes a portfolio feel like you?", "Career growth", "A portfolio is more than a collection of outcomes. It is an invitation to understand how you think.", "Ethan Brooks", "photo-1500648767791-00dcc994a43e", "photo-1498050108023-c5249f4df085"],
  ["The thoughtful founder's guide to a first launch", "Business", "A focused launch gives you something more valuable than a perfect plan: honest feedback from real people.", "Daniel Kim", "photo-1506794778202-cad84cf45f1d", "photo-1556761175-b413da4baf72"],
  ["Small experiments, better marketing", "Marketing", "Good strategy is often a string of small, well-observed experiments. Here is how to make yours more useful.", "Amara Okafor", "photo-1534528741775-53994a69daeb", "photo-1553877522-43269d4ea984"],
  ["From dashboard to decision: tell a clearer data story", "Data & AI", "The right chart is not the most complex one. It is the one that helps someone choose what to do next.", "Leo Martin", "photo-1507003211169-0a1dd7228f2d", "photo-1460925895917-afdab827c52f"],
  ["Human-first AI: five questions for product teams", "Data & AI", "Before adding a model to a product, it helps to be clear about the human problem it is meant to solve.", "Nora Patel", "photo-1531123897727-8f129e1688ce", "photo-1550745165-9bc0b252726f"],
  ["Find the light: a simple portrait exercise", "Photography", "A window, a reflector, and a little patience can teach you more about light than a complicated setup.", "Oliver James", "photo-1506794778202-cad84cf45f1d", "photo-1516035069371-29a1b244cc32"],
  ["The hidden power of a well-designed learning routine", "Learning", "A repeatable routine reduces friction and makes it easier to return to the work when life gets busy.", "Maya Chen", "photo-1534528741775-53994a69daeb", "photo-1484417894907-623942c8ee29"],
  ["Design systems are conversations, not component libraries", "Creativity", "A durable system makes shared decisions visible. The components are only one part of that conversation.", "Sofia Alvarez", "photo-1531123897727-8f129e1688ce", "photo-1561070791-2526d30994b5"],
  ["A practical path into modern frontend development", "Career growth", "You do not need to learn every framework at once. A strong foundation makes new tools easier to understand.", "Ethan Brooks", "photo-1500648767791-00dcc994a43e", "photo-1587620962725-abab7fe55159"],
  ["Make room for a business that fits your life", "Business", "A sustainable business is built around the people it serves and the person who runs it.", "Daniel Kim", "photo-1506794778202-cad84cf45f1d", "photo-1497366754035-f200968a6e72"],
] as const;

export const articles: Article[] = articleSeeds.map((seed, index) => {
  const [title, category, excerpt, author, authorPhoto, image] = seed;
  return {
    id: `article-${index + 1}`,
    title,
    category,
    excerpt,
    author,
    authorImage: `https://images.unsplash.com/${authorPhoto}?auto=format&fit=crop&w=120&q=80`,
    date: `May ${26 - index}, 2025`,
    readTime: `${4 + (index % 5)} min read`,
    image: `https://images.unsplash.com/${image}?auto=format&fit=crop&w=1000&q=85`,
    body: [
      excerpt,
      "Progress rarely comes from one perfect moment. It comes from making time to pay attention, trying something small, and being willing to learn from what happens next.",
      "At EduNova, we believe good learning is practical, generous, and open-ended. Find one idea that feels useful, put it to work this week, and notice what changes.",
    ],
  };
});

export type LearningPath = {
  id: string;
  title: string;
  role: string;
  level: string;
  duration: string;
  description: string;
  courseIds: string[];
  milestones: string[];
};

export const learningPaths: LearningPath[] = [
  {
    id: "frontend",
    title: "Frontend Developer",
    role: "Build the web, thoughtfully",
    level: "Beginner to job-ready",
    duration: "12 weeks",
    description: "A practical route from core web concepts to polished, accessible interfaces and a portfolio you can share.",
    courseIds: ["course-1", "course-9", "course-17", "course-10"],
    milestones: ["Web foundations", "Build with React", "Ship an accessible product", "Portfolio project"],
  },
  {
    id: "product-design",
    title: "UI/UX Designer",
    role: "Make digital products feel human",
    level: "Beginner to intermediate",
    duration: "10 weeks",
    description: "Build practical product thinking, visual design, research, and prototyping skills with a clear sequence of courses.",
    courseIds: ["course-2", "course-10", "course-18", "course-19"],
    milestones: ["Design foundations", "Research with intent", "Prototype and test", "Share your process"],
  },
  {
    id: "marketing",
    title: "Digital Marketer",
    role: "Grow audiences with intention",
    level: "Beginner to intermediate",
    duration: "8 weeks",
    description: "Learn to connect useful content, thoughtful communication, and simple measurement into a marketing practice.",
    courseIds: ["course-5", "course-13", "course-21", "course-4"],
    milestones: ["Know your audience", "Build a content engine", "Run a useful experiment", "Measure what matters"],
  },
  {
    id: "analytics",
    title: "Data Analyst",
    role: "Turn evidence into decisions",
    level: "Beginner to advanced",
    duration: "11 weeks",
    description: "Create a dependable analytics foundation, then learn to explain what the evidence means to your team.",
    courseIds: ["course-14", "course-6", "course-22", "course-12"],
    milestones: ["Ask better questions", "Work with data", "Build a clear dashboard", "Present a data story"],
  },
];

export type QuizQuestion = {
  id: string;
  type: "multiple-choice" | "true-false";
  question: string;
  options: string[];
  answer: string;
  explanation: string;
};

export type Quiz = {
  id: string;
  title: string;
  courseId: string;
  description: string;
  duration: string;
  questions: QuizQuestion[];
};

const q = (id: string, question: string, options: string[], answer: string, explanation: string, type: QuizQuestion["type"] = "multiple-choice"): QuizQuestion => ({ id, type, question, options, answer, explanation });

export const quizzes: Quiz[] = [
  {
    id: "quiz-web",
    title: "Web Foundations Check-in",
    courseId: "course-1",
    description: "A short knowledge check on the ideas behind clear, resilient web interfaces.",
    duration: "8 minutes",
    questions: [
      q("web-1", "What is the main role of semantic HTML?", ["To add meaning and structure to content", "To animate every page element", "To replace CSS entirely", "To store user data"], "To add meaning and structure to content", "Semantic elements describe the purpose of content, helping assistive technology and browser tools understand a page."),
      q("web-2", "Which CSS unit is relative to the root font size?", ["px", "rem", "vh", "%"], "rem", "A rem unit is based on the root element's font size, making it useful for scalable type and spacing."),
      q("web-3", "A button with a clear visible focus state is easier to use with a keyboard.", ["True", "False"], "True", "Visible focus styles help keyboard users understand where they are on the page.", "true-false"),
      q("web-4", "What should a responsive layout do?", ["Adapt to available screen space", "Hide all content on small screens", "Use only fixed pixel widths", "Require horizontal scrolling"], "Adapt to available screen space", "Responsive layouts adapt their structure to the viewport while keeping content readable and usable."),
      q("web-5", "What is a useful first step when improving page performance?", ["Measure the page", "Add more animation", "Duplicate images", "Disable all caching"], "Measure the page", "Measurement gives you evidence about where the biggest performance opportunities are."),
    ],
  },
  {
    id: "quiz-design",
    title: "Product Design Essentials",
    courseId: "course-2",
    description: "Check your understanding of user-centered design and prototyping fundamentals.",
    duration: "7 minutes",
    questions: [
      q("design-1", "What is a useful purpose of an early prototype?", ["To learn from an idea before building it fully", "To document every final detail", "To prevent user feedback", "To replace the need for research"], "To learn from an idea before building it fully", "An early prototype is a conversation starter that helps a team test assumptions with less effort."),
      q("design-2", "Good product design begins with understanding people and their context.", ["True", "False"], "True", "Understanding users and context helps teams solve the right problem, not just ship a feature.", "true-false"),
      q("design-3", "Which is the clearest usability test prompt?", ["Show me how you would find the course outline", "Do you like this button?", "This is simple, right?", "Would you use our product every day?"], "Show me how you would find the course outline", "A task-based prompt lets people act naturally without suggesting the answer."),
      q("design-4", "What is a wireframe primarily used to explore?", ["Structure and hierarchy", "Final animation timing", "Production code", "Brand photography"], "Structure and hierarchy", "Wireframes are a lightweight way to explore layout, content structure, and priorities."),
      q("design-5", "A design system should be treated as a living shared language.", ["True", "False"], "True", "A design system evolves as a team learns and its product grows.", "true-false"),
    ],
  },
  {
    id: "quiz-marketing",
    title: "Thoughtful Marketing Basics",
    courseId: "course-5",
    description: "A practical check-in on content, audience, and useful measurement.",
    duration: "6 minutes",
    questions: [
      q("marketing-1", "What is a good foundation for a content strategy?", ["A clear audience and a useful purpose", "Posting as often as possible", "Following every trend", "Measuring only impressions"], "A clear audience and a useful purpose", "Knowing who you serve and what is useful to them makes content more focused and valuable."),
      q("marketing-2", "A good metric should connect to a decision you can make.", ["True", "False"], "True", "A metric is most useful when it helps you understand an outcome or choose a next step.", "true-false"),
      q("marketing-3", "What is an experiment useful for?", ["Testing a specific assumption", "Proving every idea is correct", "Avoiding customer conversations", "Guaranteeing growth"], "Testing a specific assumption", "A focused experiment helps you learn about one clear question with manageable effort."),
      q("marketing-4", "Which is most likely to build trust over time?", ["Consistent useful communication", "Unrelated daily promotions", "Hidden pricing", "Unexplained claims"], "Consistent useful communication", "Helpful, consistent communication shows an audience what to expect and why it matters."),
      q("marketing-5", "A small campaign test can be valuable even if it does not increase sales immediately.", ["True", "False"], "True", "A well-designed test can reveal which message or audience deserves more attention.", "true-false"),
    ],
  },
  {
    id: "quiz-data",
    title: "Data Storytelling Warm-up",
    courseId: "course-6",
    description: "Practice selecting evidence and communicating it with clarity.",
    duration: "8 minutes",
    questions: [
      q("data-1", "What should a data story help its audience do?", ["Understand evidence and make a decision", "Look at as many charts as possible", "Ignore context", "Replace all discussion"], "Understand evidence and make a decision", "A clear data story connects evidence to context and a useful next action."),
      q("data-2", "More visual complexity always makes a chart easier to understand.", ["True", "False"], "False", "The best chart is the simplest one that makes the important comparison clear.", "true-false"),
      q("data-3", "What is a useful first question before creating a chart?", ["What do I want someone to notice?", "Which chart is the most decorative?", "Can I add more colors?", "How many labels can fit?"], "What do I want someone to notice?", "A clear message helps determine which visual form will support understanding."),
      q("data-4", "Why should a chart include context?", ["To help people interpret the values", "To increase the file size", "To hide the source", "To remove uncertainty"], "To help people interpret the values", "Context helps an audience understand what is being measured and what the values mean."),
      q("data-5", "Data analysis should make uncertainty visible when it matters.", ["True", "False"], "True", "Being honest about uncertainty helps people make more informed decisions.", "true-false"),
    ],
  },
];

export type Assignment = {
  id: string;
  title: string;
  courseId: string;
  dueDate: string;
  status: "In progress" | "Upcoming" | "Submitted";
  description: string;
  instructions: string[];
};

export const assignments: Assignment[] = [
  { id: "assignment-1", title: "Create a one-page product brief", courseId: "course-2", dueDate: "May 28, 2025", status: "In progress", description: "Describe a small product opportunity and the people it could help.", instructions: ["Choose a clear audience", "Write a single problem statement", "Add three questions you would like to research"] },
  { id: "assignment-2", title: "Build an accessible landing page", courseId: "course-1", dueDate: "May 31, 2025", status: "Upcoming", description: "Apply semantic structure, responsive layout, and visible focus states.", instructions: ["Start from a simple wireframe", "Use semantic HTML landmarks", "Check your page at mobile and desktop widths"] },
  { id: "assignment-3", title: "Tell a story with one chart", courseId: "course-6", dueDate: "Jun 02, 2025", status: "In progress", description: "Choose a small dataset and make one meaningful observation clear.", instructions: ["Write the takeaway first", "Choose a chart that supports the comparison", "Add a short note about the data source"] },
  { id: "assignment-4", title: "Plan a useful content experiment", courseId: "course-5", dueDate: "Jun 05, 2025", status: "Upcoming", description: "Turn one audience question into a measurable, low-effort experiment.", instructions: ["Write a testable assumption", "Define one success signal", "Decide what you will do with the result"] },
  { id: "assignment-5", title: "Share a visual identity study", courseId: "course-3", dueDate: "Jun 08, 2025", status: "Submitted", description: "Show how a small set of visual choices can make a brand feel consistent.", instructions: ["Create a small color and type palette", "Apply the system to three touchpoints", "Explain one design decision"] },
];

export const testimonials = [
  { name: "Aisha Rahman", role: "Product designer", quote: "EduNova gave me the structure to turn a new interest into work I am proud to share.", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=180&q=85" },
  { name: "Marcus Lee", role: "Frontend developer", quote: "I can learn in the gaps of my week, then put each new idea straight into practice.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=180&q=85" },
  { name: "Elena Torres", role: "Independent founder", quote: "The lessons feel human, specific, and generous. It feels like having a mentor in your corner.", image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=180&q=85" },
];

export const faqItems = [
  { question: "Can I learn at my own pace?", answer: "Yes. In this demo platform, courses are self-paced and you can return to lessons whenever you like. Your progress is saved in this browser only." },
  { question: "Do I need experience to get started?", answer: "Many courses are designed for beginners. Each course lists its level and suggested prerequisites so you can choose a comfortable starting point." },
  { question: "Are certificates officially accredited?", answer: "No. Certificates in this template are illustrative demo certificates and are not accredited or independently verifiable." },
  { question: "Can I use EduNova on my phone?", answer: "Yes. The interface is responsive and adapts to phones, tablets, laptops, and desktop screens." },
];

export const plans = [
  { id: "free", name: "Free", description: "A thoughtful place to begin.", monthly: 0, yearly: 0, features: ["Access to free lessons", "One learning path", "Progress saved in this browser", "Community learning notes"] },
  { id: "pro", name: "Pro", description: "For curious, consistent learners.", monthly: 19, yearly: 15, features: ["Every course in the catalog", "All learning paths", "Practice assignments", "Demo certificates", "Downloadable resources"] },
  { id: "premium", name: "Premium", description: "A little more support for big goals.", monthly: 39, yearly: 29, features: ["Everything in Pro", "Instructor office-hour demos", "Project feedback examples", "Career development library", "Priority learning support"] },
];

export const courseById = (id: string) => courses.find((course) => course.id === id);
