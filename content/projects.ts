import type { Project } from "@/lib/types"

/**
 * Portfolio projects, shown in the order listed.
 * Images live in /public/images. Omit `links.live` if there is no live demo.
 */
export const projects: Project[] = [
  {
    slug: "avion-ecommerce-marketplace",
    title: "Avion Ecommerce Marketplace",
    description:
      "A modern e-commerce platform built with Next.js and TypeScript, featuring user authentication, product management, shopping cart, and complete checkout system with responsive design.",
    image: "/images/ecom.jpg",
    category: "E-commerce",
    featured: true,
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
    links: {
      github: "https://github.com/vikramdotcom/Quater02_Full-Stack_Marketplace_Hackathon",
      live: "https://hackathone-quater-2.vercel.app/",
    },
    date: "January 2024",
  },
  {
    slug: "dynamic-tshirts-store",
    title: "Dynamic T shirts Store",
    description:
      "A dynamic online T-shirt store where users can browse, customize, and purchase unique T-shirt designs. Built with modern web technologies, the platform features a responsive interface, seamless shopping experience, and easy product management.",
    image: "/images/yugen.png",
    category: "E-commerce",
    featured: true,
    tech: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    links: {
      github: "https://github.com/vikramdotcom/live-tshirts-store",
      live: "https://live-tshirts-store.vercel.app/",
    },
    date: "April 2024",
  },
  {
    slug: "openai-advance-agent",
    title: "Openai Advance Agent",
    description:
      "An advanced agent application that integrates with OpenAI's API to provide intelligent responses and actions. Built with Python and Chainlit, featuring user authentication for secure access.",
    image: "/images/age.webp",
    category: "AI Agent",
    featured: true,
    tech: ["Python", "Openai api", "chainlit", "Authentication"],
    links: { github: "https://github.com/vikramdotcom/Advance_Agent" },
    date: "January 2025",
  },
  {
    slug: "anime-search-app",
    title: "Real time anime search app",
    description:
      "A responsive web app that allows users to search for anime titles in real time, view detailed information, and discover trending shows. Built with Python and Streamlit for a fast, interactive experience.",
    image: "/images/anim.png",
    category: "Web App",
    tech: ["Streamlit", "Python"],
    links: {
      github: "https://github.com/vikramdotcom/Anime_Explorer_Streamlit",
      live: "https://animetracker.streamlit.app/",
    },
    date: "December 2024",
  },
  {
    slug: "real-estate-website",
    title: "Real state website",
    description:
      "A modern real estate website showcasing properties with search filters, property details, and user-friendly navigation. Built with semantic HTML, CSS, and vanilla JavaScript for a lightweight, fast experience.",
    image: "/images/apk.png",
    category: "Website",
    featured: true,
    tech: ["HTML", "CSS", "JavaScript"],
    links: {
      github: "https://github.com/vikramdotcom/apna-ghar-karachi",
      live: "https://apnagharkarachi.vercel.app/",
    },
    date: "January 2025",
  },
  {
    slug: "book-store-application",
    title: "Book Store Application",
    description:
      "A comprehensive book store app with user authentication, book reviews, wishlist functionality, and order tracking. Features a clean interface for browsing and purchasing books.",
    image: "/images/bs.png",
    category: "Web App",
    tech: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    links: {
      github: "https://github.com/vikramdotcom/Assignment_Books_Store_Crud_Operations",
      live: "https://assignment-books-store-crud-operations.vercel.app/",
    },
    date: "May 2024",
  },
]
