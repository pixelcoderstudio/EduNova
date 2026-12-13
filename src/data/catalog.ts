export type Lesson = {
  id: string;
  title: string;
  duration: string;
  preview?: boolean;
};

export type CourseModule = {
  id: string;
  title: string;
  lessons: Lesson[];
};

export type Course = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  lessonCount: number;
  rating: number;
  reviews: number;
  students: number;
  price: number;
  oldPrice: number;
  instructorId: string;
  image: string;
  shortDescription: string;
  description: string;
  outcomes: string[];
  requirements: string[];
  modules: CourseModule[];
  createdAt: string;
  popular: boolean;
};

export const categories = [
  { name: "Web Development", icon: "code", count: 148, color: "lavender" },
  { name: "UI/UX Design", icon: "design", count: 96, color: "peach" },
  { name: "Graphic Design", icon: "palette", count: 74, color: "mint" },
  { name: "Business", icon: "briefcase", count: 112, color: "blue" },
  { name: "Marketing", icon: "trend", count: 83, color: "yellow" },
  { name: "Data Science", icon: "chart", count: 67, color: "pink" },
  { name: "Artificial Intelligence", icon: "brain", count: 54, color: "lavender" },
  { name: "Photography", icon: "camera", count: 42, color: "peach" },
];

const imageIds = [
  "photo-1498050108023-c5249f4df085",
  "photo-1561070791-2526d30994b5",
  "photo-1558655146-9f40138edfeb",
  "photo-1553877522-43269d4ea984",
  "photo-1516321318423-f06f85e504b3",
  "photo-1519389950473-47ba0277781c",
  "photo-1523726491678-bf852e717f6a",
  "photo-1460925895917-afdab827c52f",
  "photo-1551288049-bebda4e38f71",
  "photo-1513364776144-60967b0f800f",
  "photo-1516035069371-29a1b244cc32",
  "photo-1499750310107-5fef28a66643",
  "photo-1550745165-9bc0b252726f",
  "photo-1545235617-9465d2a55698",
  "photo-1559028012-481c04fa702d",
  "photo-1556761175-b413da4baf72",
  "photo-1587620962725-abab7fe55159",
  "photo-1523240795612-9a054b0db644",
  "photo-1516321165247-4aa89a48be28",
  "photo-1534751516642-a1af1ef26a56",
  "photo-1470770841072-f978cf4d019e",
  "photo-1497366754035-f200968a6e72",
  "photo-1516979187457-637abb4f9353",
  "photo-1484417894907-623942c8ee29",
];

const imageUrl = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const courseSeeds = [
  ["Modern React & TypeScript", "Web Development", "Intermediate", 79, 12, 1, "Build polished, production-ready interfaces with the tools teams use every day."],
  ["Product Design: From Brief to Prototype", "UI/UX Design", "Beginner", 69, 9, 2, "Turn an early product idea into a thoughtful, testable digital experience."],
  ["Visual Identity for Digital Brands", "Graphic Design", "Intermediate", 59, 8, 3, "Create a visual system that gives a brand clarity, character, and consistency."],
  ["The Creative Entrepreneur Playbook", "Business", "Beginner", 89, 14, 4, "Build a more confident foundation for your next independent business."],
  ["Content Marketing That Converts", "Marketing", "Beginner", 49, 7, 5, "Make useful content your most consistent engine for audience growth."],
  ["Data Storytelling with Python", "Data Science", "Intermediate", 99, 16, 6, "Find the signal in your data and communicate it with memorable visuals."],
  ["Practical Generative AI for Creators", "Artificial Intelligence", "Beginner", 69, 10, 7, "Use emerging AI tools with a clear, human-centered creative workflow."],
  ["The Art of Natural Light Photography", "Photography", "Beginner", 54, 8, 8, "Learn to find beautiful light and make considered photographs anywhere."],
  ["Full-stack Foundations with Next.js", "Web Development", "Advanced", 119, 18, 1, "Ship a complete, fast web experience with modern React and Next.js patterns."],
  ["Design Systems for Growing Teams", "UI/UX Design", "Advanced", 89, 11, 2, "Create a flexible design language that helps a team move with confidence."],
  ["Illustration: Shape, Color & Story", "Graphic Design", "Beginner", 44, 7, 3, "Build a distinctive illustration practice from simple shapes and ideas."],
  ["Finance Essentials for Founders", "Business", "Intermediate", 79, 12, 4, "Understand the numbers behind a healthy, sustainable business."],
  ["Email Strategy & Lifecycle Journeys", "Marketing", "Intermediate", 59, 9, 5, "Design thoughtful email journeys that earn attention and build trust."],
  ["SQL for Real-world Analysis", "Data Science", "Beginner", 64, 10, 6, "Ask better questions of your data with practical SQL skills."],
  ["AI Product Thinking", "Artificial Intelligence", "Advanced", 109, 14, 7, "Move beyond the hype and design useful AI-powered products."],
  ["Portrait Photography, Made Simple", "Photography", "Intermediate", 74, 10, 8, "Create relaxed, expressive portraits in studio or available light."],
  ["Accessible Web Interfaces", "Web Development", "Intermediate", 69, 11, 1, "Make inclusive interfaces that work beautifully for more people."],
  ["UX Research for Product Teams", "UI/UX Design", "Intermediate", 79, 12, 2, "Turn thoughtful research into clear product decisions and priorities."],
  ["Typography in the Real World", "Graphic Design", "Advanced", 54, 8, 3, "Use type with intention across brand, editorial, and digital work."],
  ["Lead with Clarity and Empathy", "Business", "Intermediate", 84, 13, 4, "Build the communication habits that help creative teams do their best work."],
  ["Social Media, Without the Noise", "Marketing", "Beginner", 0, 6, 5, "Build a sustainable social strategy around ideas worth sharing."],
  ["Dashboards that Drive Decisions", "Data Science", "Advanced", 94, 15, 6, "Design analytical dashboards that help teams move from metrics to action."],
  ["Machine Learning: A Gentle Start", "Artificial Intelligence", "Intermediate", 99, 13, 7, "Understand core machine-learning ideas through clear, hands-on examples."],
  ["Travel Photography & Visual Journaling", "Photography", "Beginner", 49, 7, 8, "Capture a place with curiosity and shape your images into a visual story."],
] as const;

const lessonSets = [
  ["Course orientation", "Set up your toolkit", "The principles that matter"],
  ["Understand the foundations", "Explore the key building blocks", "Make confident early choices"],
  ["Work through a real example", "Practice with a guided project", "Refine your process"],
  ["Bring it all together", "Share your finished work", "Plan your next steps"],
];

export const courses: Course[] = courseSeeds.map((seed, index) => {
  const [title, category, level, price, durationHours, instructorNumber, shortDescription] = seed;
  const id = `course-${index + 1}`;
  const topic = title.split(":")[0].split(" with ")[0];
  const hours = index === 6 ? 4 : index === 20 ? 3 : durationHours;
  const modules: CourseModule[] = lessonSets.map((lessonTitles, moduleIndex) => ({
    id: `${id}-module-${moduleIndex + 1}`,
    title: ["Begin with intention", "Build your core skills", "Practice in the real world", "Make it your own"][moduleIndex],
    lessons: lessonTitles.map((lessonTitle, lessonIndex) => ({
      id: `${id}-lesson-${moduleIndex * 3 + lessonIndex + 1}`,
      title: moduleIndex === 0 ? lessonTitle : `${lessonTitle} ${topic}`,
      duration: `${5 + ((index + moduleIndex + lessonIndex) % 8)} min`,
      preview: moduleIndex === 0 && lessonIndex === 0,
    })),
  }));

  return {
    id,
    title,
    subtitle: shortDescription,
    category,
    level,
    duration: `${hours}h ${index % 3 === 0 ? "20m" : index % 3 === 1 ? "45m" : "10m"}`,
    lessonCount: 12,
    rating: Number((4.7 + ((index % 4) * 0.1)).toFixed(1)),
    reviews: 186 + index * 37,
    students: 1280 + index * 463,
    price,
    oldPrice: price === 0 ? 0 : Math.round(price * 1.35),
    instructorId: `instructor-${instructorNumber}`,
    image: imageUrl(imageIds[index], 1000),
    shortDescription,
    description: `${shortDescription} In this practical, expert-led course, you will move from core ideas to confident application with short lessons, useful exercises, and a project you can make your own. Learn at a pace that works for you, revisit every lesson, and leave with skills you can put to work right away.`,
    outcomes: [
      `Understand the essential ideas behind ${topic.toLowerCase()}`,
      "Apply a repeatable process to a realistic project",
      "Make stronger, more considered creative decisions",
      "Build a portfolio-ready outcome with confidence",
    ],
    requirements: ["A curious mind and a willingness to practice", "No previous experience required unless noted"],
    modules,
    createdAt: `2025-${String(12 - (index % 10)).padStart(2, "0")}-${String(24 - (index % 20)).padStart(2, "0")}`,
    popular: index < 8 || index % 5 === 0,
  };
});

export const getCourseProgress = (course: Course, completedLessons: Record<string, string[]>) => {
  const completedCount = completedLessons[course.id]?.length ?? 0;
  return Math.min(100, Math.round((completedCount / course.lessonCount) * 100));
};

export const getCourseLessons = (course: Course) => course.modules.flatMap((module) => module.lessons);
