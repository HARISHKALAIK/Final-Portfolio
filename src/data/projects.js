import skillimg from "../assets/skills.png";
import wavesmist from "../assets/waves.png";
import gymImg from "../assets/gyy.jpg";
import restaurantImg from "../assets/res.jpg";
import mobileImg from "../assets/mo.jpg";
import Smart from "../assets/smart.png";
import Stark from "../assets/stark.png";

/**
 * slug     → URL of the detail page: /projects/<slug>
 * features → key features (taken from the description)
 * tech     → only listed when the description names the stack
 */
const projects = [
  {
    slug: "gym-management-system",
    title: "Gym Management System",
    category: "Management System",
    desc: "Built a full-featured gym member management system with CRUD operations, member profiles, and personalized diet plan management. Created scalable Spring Boot REST APIs and responsive React.js interfaces optimized for administrative workflows. Leveraged MongoDB's flexible document model for efficient storage and fast retrieval of member data.",
    features: [
      "Full CRUD operations for gym members",
      "Detailed member profiles",
      "Personalized diet plan management",
      "Scalable Spring Boot REST APIs",
      "Responsive React.js admin interface",
      "MongoDB document storage for fast member lookups",
    ],
    tech: ["React.js", "Spring Boot", "MongoDB", "REST API"],
    github: "https://github.com/HARISHKALAIK/Gym-Management-Website.git",
    visit: "https://gym-management-website-lemon.vercel.app/",
    image: gymImg,
  },
  {
    slug: "restaurant-management-system",
    title: "Restaurant Management System",
    category: "Management System",
    desc: "A restaurant management application that handles table booking, food ordering, menu management, kitchen workflow, and billing operations with a modern responsive interface. Online reservation platform for breakfast, lunch & dinner sessions with booking confirmation and history management. Features include menu browsing, celebration/party reservations, and a centralized secure backend API. Responsive UI with scalable architecture to eliminate booking conflicts and reduce manual reservation inefficiencies.",
    features: [
      "Table booking and food ordering",
      "Menu management and kitchen workflow",
      "Billing operations",
      "Breakfast, lunch & dinner reservations with confirmation and history",
      "Celebration / party reservations",
      "Centralized secure backend API",
    ],
    github: "https://github.com/HARISHKALAIK/restaurant_website",
    visit: "https://restaurantwebsite-hazel.vercel.app/",
    image: restaurantImg,
  },
  {
    slug: "stark-elevators",
    title: "Stark Elevators Bangalore",
    category: "Corporate Website",
    desc: "Stark NextGen Elevators is a modern corporate website developed to showcase the company's elevator solutions, products, and services through a professional and user-friendly digital platform. The website focuses on creating a strong online presence with a clean interface, visually appealing layouts, and easy navigation.",
    features: [
      "Showcase of elevator solutions, products and services",
      "Clean, professional interface",
      "Visually appealing layouts",
      "Easy, user-friendly navigation",
    ],
    github: "https://github.com/HARISHKALAIK/stark-elevators.git",
    visit: "https://stark-elevators.vercel.app/",
    image: Stark,
  },
  {
    slug: "smart-fix-ai",
    title: "Smart Fix AI",
    category: "AI Web Application",
    desc: "SmartFix AI is an AI-powered web application designed to help users identify technical issues and find suitable solutions through an intelligent, user-friendly platform. The project aims to simplify troubleshooting by providing an intuitive interface where users can explore features, understand the problem-solving process, and interact with an AI chatbot for assistance.",
    features: [
      "AI-powered identification of technical issues",
      "Suggested solutions for each problem",
      "AI chatbot for guided assistance",
      "Intuitive interface explaining the problem-solving process",
    ],
    github: "https://github.com/HARISHKALAIK/SmartFix-AI.git",
    visit: "https://smart-fix-ai-lftf.vercel.app/",
    image: Smart,
  },
  {
    slug: "hello-mobile-shop",
    title: "Hello Mobile Shop",
    category: "E-commerce",
    desc: "A mobile shop website developed to showcase smartphones, accessories, offers, customer orders, invoice generation, and responsive product management features.",
    features: [
      "Smartphone and accessory showcase",
      "Offers and promotions",
      "Customer order handling",
      "Invoice generation",
      "Responsive product management",
    ],
    github: "https://github.com/yourprofile/hello-mobile-shop",
    visit: "https://your-mobile-demo.com",
    image: mobileImg,
  },
  {
    slug: "skillsquare",
    title: "Skillsquare Act Assessment",
    category: "EdTech Platform",
    desc: "SkillSquare is a comprehensive career development and talent assessment platform designed to help students, colleges, and organizations identify strengths, bridge skill gaps, and improve employability. The platform provides assessment-driven insights, personalized learning recommendations, career guidance, and placement readiness support through an intuitive web-based interface. It aims to connect education with industry requirements by enabling skill evaluation, career planning, mentoring, and workforce development solutions.",
    features: [
      "Assessment-driven skill insights",
      "Personalized learning recommendations",
      "Career guidance and planning",
      "Placement readiness support",
      "Skill evaluation and mentoring",
    ],
    github: "https://github.com/yourprofile/gym-management",
    visit: "https://skillsquare-vvhj.vercel.app/",
    image: skillimg,
  },
  {
    slug: "waves-and-mist",
    title: "Waves and Mist",
    category: "Travel & Hospitality",
    desc: "Waves and Mist is a serene coastal getaway designed to offer a relaxing escape surrounded by the beauty of the sea, misty landscapes, and refreshing natural surroundings. The platform showcases comfortable stays, scenic views, and memorable experiences for travelers looking to unwind away from the busy city life. It provides visitors with an easy way to explore accommodation options, discover nearby attractions, and plan a peaceful seaside stay.",
    features: [
      "Showcase of stays, scenic views and experiences",
      "Explore accommodation options",
      "Discover nearby attractions",
      "Plan a seaside stay with ease",
    ],
    github: "https://github.com/yourprofile/waves-and-mist",
    visit: "https://www.wavesmist.com/",
    image: wavesmist,
  },
];

/** Hides placeholder links (e.g. "yourprofile") until real ones are added. */
export const isRealLink = (url) =>
  Boolean(url) && !/yourprofile|your-mobile-demo/i.test(url);

export const getDomain = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch (e) {
    return "";
  }
};

export default projects;
