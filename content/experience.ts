import type { Education, Experience } from "@/lib/types"

/** Work history, most relevant first. */
export const experience: Experience[] = [
  {
    title: "Web & AI Developer",
    company: "Upwork",
    duration: "Aug 2024 - Present",
    responsibilities: [
      "Developed responsive and interactive web applications using TypeScript Next.js and Tailwind CSS.",
      "Integrated Sanity CMS for dynamic content management.",
      "Optimized web pages for performance and SEO.",
      "Collaborated with designers and clients to deliver user-friendly UI/UX solutions.",
      "Developed modular and reusable components with Next.js and Tailwind CSS, ensuring high-quality, maintainable, and scalable codebases.",
      "Developed a modular, single-page web application in React that incorporated responsive design principles.",
    ],
  },
  {
    title: "Home Tutor",
    company: "English language, Science and IT",
    duration: "Mar 2024 - Feb 2025",
    responsibilities: [
      "Provided personalized tutoring in commerce, computer science, and English language.",
      "Assisted students in improving their English speaking and writing skills.",
      "Prepared students for exams and improved their academic performance.",
      "Used interactive teaching methods to enhance student engagement and understanding.",
    ],
  },
  {
    title: "Intern",
    company: "Combine Foundation",
    website: "https://www.combinegrp.com",
    duration: "May 2025 - July 2025",
    responsibilities: [
      "Frontend Development: Created fast, responsive interfaces using HTML, CSS, JavaScript, TypeScript, Reactjs, Nextjs, Sanity.",
      "E-commerce Development: Built and managed responsive e-commerce websites with payment integration.",
      "Portal Development: Developed secure and user friendly web portal with real-time features.",
      "Graphic Design: Designed creative visuals and brand assets for web and social media.",
      "Marketing: Managed social media content and campaigns to boost online reach and engagement.",
    ],
  },
]

export const education: Education[] = [
  {
    title: "Certified Agentic AI & W3.0 Developer",
    institution: "Governor Initiative of Artificial Intelligence and Computing",
    duration: "Feb 2024 - Aug 2025",
    type: "certification",
    achievements: [
      "Developed problem-solving and analytical skills applicable to web development.",
      "Applied commerce knowledge to enhance user experience in e-commerce and business-oriented web applications.",
    ],
  },
  {
    title: "Bachelor of Commerce | B.com Graduate",
    institution: "University of Sindh",
    duration: "Oct 2022 - Feb 2025",
    type: "degree",
    achievements: [
      "Gained a strong foundation in business, accounting, and finance.",
      "Developed problem-solving and analytical skills applicable to web development.",
      "Applied commerce knowledge to enhance user experience in e-commerce and business-oriented web applications.",
    ],
  },
]
