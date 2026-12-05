export const skills = {
  Frontend: [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Redux Toolkit",
    "React Query",
    "Tailwind CSS",
    "HTML5",
    "CSS3",
    "Responsive Web Design"
  ],

  Backend: [
    "Node.js",
    "Express.js",
    "REST APIs",
    "JWT Authentication",
    "OAuth",
    "Socket.IO",
    "Repository Architecture",
    "Role-Based Access Control"
  ],

  Database: [
    "MongoDB",
    "Mongoose",
    "PostgreSQL",
    "MySQL"
  ],

  "Tools & Deployment": [
    "Git",
    "GitHub",
    "Vercel",
    "Render",
    "AWS",
    "AWS S3",
    "Docker Basics",
    "CI/CD",
    "GitHub Actions"
  ]
};


export const projects = [
  {
    title: "Yanmu – Online Coaching Platform",
    description:
      "A professional full-stack online coaching and consultation platform that connects users with experts. Users can explore expert profiles, check availability, book online coaching sessions, and manage appointments, while experts and administrators can manage schedules, bookings, and platform operations.",

    features: [ "Online coaching and consultation booking",
       "User, expert, and super administrator modules",
        "Role-based authentication and authorization using JWT", 
        "Expert registration and approval workflow",
         "Expert profile and category management",
          "Availability and time-slot management",
           "Timezone-based session scheduling",
            "Booking and appointment management",
             "Notification management",
              "Scalable repository architecture",
             "SEO-friendly page titles and meta descriptions for expert and category pages",
  "Clean, descriptive URLs for expert profiles and categories",
  "Open Graph and Twitter card tags for link sharing",
  "XML sitemap and robots.txt for search engine crawling",
  "Structured data (JSON-LD) for expert profiles",
  "Mobile-first responsive layout with optimized, lazy-loaded images",
  "Page speed optimization with code splitting and compressed assets",
  "Google Analytics and Google Search Console integration", ],

    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "React Query",
      "JWT",
      "AWS S3",
    ],

    liveUrl: "https://yanmu.qa",

  },
{
  title: "Project Management and Employee Tracking Application",

  description:
    "A collaborative project and task management platform that helps teams organize projects, assign responsibilities, manage workflows, communicate in real time, conduct online meetings, and track employee working hours using clock-in and clock-out functionality.",

  features: [
    "Assign and reassign tasks",
    "Drag-and-drop task management board",
    "Pending, In Progress, and Completed task workflows",
    "Real-time team chat using Socket.IO",
    "Real-time notifications",
    "Online video meetings using ZegoCloud",
    "Employee clock-in and clock-out tracking",
    "Employee working-hours tracking",
    "Image and file management using Cloudinary",
    "Role-based authentication and authorization",
  ],

  technologies: [
    "React",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Socket.IO",
    "ZegoCloud",
    "Cloudinary",
  ],

  liveUrl: "https://project-2-alpha-gray.vercel.app/",

  githubUrl: "https://github.com/nijas12345/Project-2",
},
{
  title: "KickCraze – Shoes E-commerce Platform",

  description:
    "A full-stack footwear e-commerce platform developed using EJS server-side templates. The application allows customers to browse shoes, search and filter products, manage their cart, place orders, and access a responsive shopping experience, while administrators can manage products, users, and orders.",

  features: [
    "Server-side rendered storefront using EJS",
    "Shoes and product catalogue",
    "Product search and filtering",
    "User registration and authentication",
    "Shopping cart management",
    "Checkout and order placement",
    "Customer order history",
    "Administrative product management",
    "User and order management",
    "Responsive user interface",
  ],

  technologies: [
    "EJS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JavaScript",
    "Bootstrap",
  ],

  liveUrl: "https://kickcraze-e-commerece-website.onrender.com",

  githubUrl:
    "https://github.com/nijas12345/KickCraze-e-commerece-website",
},


  {
    title: "Technomass Steel – Business Website",

    description:
      "A freelance business website developed for Technomass Steel Welding LLC, a UAE-based steel fabrication company. The website was built with a strong focus on performance, search engine visibility, responsive design, and customer enquiry generation.",

    features: [
      "Responsive and mobile-friendly business website",
      "Static Site Generation for improved performance",
      "SEO optimization for Google and Bing search engines",
      "SEO metadata, sitemap, and robots.txt configuration",
      "Google Search Console integration",
      "Bing Webmaster Tools integration",
      "Customer enquiry emails using Resend",
      "WhatsApp enquiry integration",
      "Optimized images using Next.js Image",
      "Vercel deployment with a custom domain",
    ],

    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "SSG",
      "Resend",
      "Google Search Console",
      "Bing Webmaster Tools",
      "Vercel",
    ],

    liveUrl: "https://technomasssteel.com",

  },
];



export const experiences = [
  {
    role: "MERN Stack Developer",
    company: "Ginger Technologies",
    period: "2025-Present",
    description:
      "Worked on frontend and backend web application development using React, Next.js, Redux Toolkit, React Query, Node.js, Express.js and MongoDB. Built reusable interfaces, integrated REST APIs and handled authentication, debugging and deployment."
  },
  {
    role: "Full Stack Developer Intern",
    company: "Brototype",
    period: "2023-2025",
    description:
      "Developed a project management application and an e-commerce website. Gained hands-on experience in full-stack architecture, API integration, authentication, database design and responsive user interfaces."
  }
];
