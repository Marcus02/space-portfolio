import {
  RxGithubLogo,
  RxLinkedinLogo,
} from "react-icons/rx";

export const SKILL_DATA = [
  {
    skill_name: "HTML",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "React",
    image: "react.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "TypeScript",
    image: "ts.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Next.js",
    image: "next.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 40,
    height: 40,
  },
] as const;

export const SOCIALS = [
  {
    name: "GitHub",
    icon: RxGithubLogo,
    link: "https://github.com/Marcus02",
  },
  {
    name: "LinkedIn",
    icon: RxLinkedinLogo,
    link: "https://www.linkedin.com/in/ayan-khan-603373255",
  },
] as const;

export const FRONTEND_SKILL = [
  {
    skill_name: "HTML",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "React",
    image: "react.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "TypeScript",
    image: "ts.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Next.js",
    image: "next.png",
    width: 80,
    height: 80,
  },
] as const;

export const BACKEND_SKILL = [
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 40,
    height: 40,
  },
] as const;

export const FULLSTACK_SKILL = [] as const;

export const OTHER_SKILL = [] as const;

export const PROJECTS = [
  {
    title: "GeoProfiles",
    description:
      "Developed a React.js web app to display user profiles with interactive maps using Mapbox and external API integration (Due to security reasons I hide my API key in .env.local variable). And also i used cursor Ai and Bolt Ai to create this project efficiently.",
    image: "/projects/project-1.png",
    link: "https://project-seven-eosin-21.vercel.app/",
  },
  {
    title: "ChatVerse AI",
    description:
      "Developed a modern AI chatbot using Next.js and TypeScript, integrated with the Gemini API for real-time conversational responses. Designed a sleek and responsive UI using shadcn/ui and Tailwind CSS. Used v0.dev for rapid UI generation and Cursor AI for efficient development. For security reasons, the Gemini API key is securely stored in .env.local.",
    image: "/projects/project-2.png",
    link: "https://chatbot-two-smoky-16.vercel.app/",
  },
  {
    title: "E-commerce Platform",
    description:
      "Developed a full-stack e-commerce website with product management, user authentication, and secure payment processing using Next.js 15 and TypeScript. Built an admin dashboard with real-time analytics, integrated Razorpay for payments, and created a modern UI with glass morphism effects using Tailwind CSS. Implemented MongoDB database, role-based access control, and RESTful APIs for seamless product and order management.",
    image: "/projects/project-3.png",
    link: "https://ecommerce-lemon-eta.vercel.app/",
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Contact",
    data: [
      {
        name: "+91 8643093934",
        icon: null,
        link: "tel:+918643093934",
      },
      {
        name: "ayan25005@gmail.com",
        icon: null,
        link: "mailto:ayan25005@gmail.com",
      },
      {
        name: "Arvind nagar sarkanda Bilaspur Chhattisgarh",
        icon: null,
        link: "#",
      },
    ],
  },
  {
    title: "Education",
    data: [
      {
        name: "IGNTU UNIVERSITY",
        icon: null,
        link: "#",
      },
      {
        name: "MCA (Master's In Computer Application)",
        icon: null,
        link: "#",
      },
      {
        name: "MCA 3rd SEM - 7.4 CGPA 2023-2025",
        icon: null,
        link: "#",
      },
    ],
  },
  {
    title: "Skills",
    data: [
      {
        name: "HTML & CSS",
        icon: null,
        link: "#",
      },
      {
        name: "Basic JavaScript, React.js",
        icon: null,
        link: "#",
      },
      {
        name: "Tailwind, Next.js, MS Office",
        icon: null,
        link: "#",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  {
    title: "About me",
    link: "#about-me",
  },
  {
    title: "Skills",
    link: "#skills",
  },
  {
    title: "Education",
    link: "#education",
  },
  {
    title: "Projects",
    link: "#projects",
  },
] as const;

export const LINKS = {
  sourceCode: "https://github.com/sanidhyy/space-portfolio",
};
