// Education Logos
import bcsCollage_Logo from "../../assets/education_logo/bcsCollage_Logo.jpg";
import JuniorCollageLogo from "../../assets/education_logo/juniorCollage_Logo.jpg";

// Skills Logos
import htmlLogo from "../../assets/tech_logo/html.png";
import cssLogo from "../../assets/tech_logo/css.png";
import sassLogo from "../../assets/tech_logo/sass.png";
import javascriptLogo from "../../assets/tech_logo/javascript.png";
import reactjsLogo from "../../assets/tech_logo/reactjs.png";
import reduxLogo from "../../assets/tech_logo/redux.png";
import nextjsLogo from "../../assets/tech_logo/nextjs.png";
import tailwindcssLogo from "../../assets/tech_logo/tailwindcss.png";
import materialuiLogo from "../../assets/tech_logo/materialui.png";
import bootstrapLogo from "../../assets/tech_logo/bootstrap.png";
import nodejsLogo from "../../assets/tech_logo/nodejs.png";
import expressjsLogo from "../../assets/tech_logo/express.png";
import mysqlLogo from "../../assets/tech_logo/mysql.png";
import mongodbLogo from "../../assets/tech_logo/mongodb.png";
import firebaseLogo from "../../assets/tech_logo/firebase.png";
import pythonLogo from "../../assets/tech_logo/python.png";
import typescriptLogo from "../../assets/tech_logo/typescript.png";
import gitLogo from "../../assets/tech_logo/git.png";
import githubLogo from "../../assets/tech_logo/github.png";
import vscodeLogo from "../../assets/tech_logo/vscode.png";
import postmanLogo from "../../assets/tech_logo/postman.png";
import mcLogo from "../../assets/tech_logo/mc.png";
import figmaLogo from "../../assets/tech_logo/figma.png";
import netlifyLogo from "../../assets/tech_logo/netlify.png";
import vercelLogo from "../../assets/tech_logo/vercel.png";
import postgreLogo from "../../assets/tech_logo/postgre.png";

// Experience Logo
import webcryptLogo from "../../assets/company_logo/webcryptLogo.jpg";

// Project Section Logo's

import githubDetectiveLogo from "../../assets/work_log/github_detective.png";
import AirbnbLogo from "../../assets/work_log/Airbnb_clone.png";
import github_clone_Logo from "../../assets/work_log/github_clone.png";
import zoomLogo from "../../assets/work_log/Zoom_clone.png";
import zerodhaLogo from "../../assets/work_log/Zerodha_clone.png";
import mernAuthLogo from "../../assets/work_log/MERN_AUTH.png";
import crudOprationsLogo from "../../assets/work_log/CRUD_operations.png";
import countrySereachLogo from "../../assets/work_log/country_search.png";
import portfolioLogo from "../../assets/work_log/portfolio.png";

export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "SASS", logo: sassLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Redux", logo: reduxLogo },
      { name: "Next JS", logo: nextjsLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Material UI", logo: materialuiLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node JS", logo: nodejsLogo },
      { name: "Express JS", logo: expressjsLogo },
      { name: "MySQL", logo: mysqlLogo },
      { name: "MongoDB", logo: mongodbLogo },
      { name: "Firebase", logo: firebaseLogo },
      { name: "PostgreSQL", logo: postgreLogo },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "Python", logo: pythonLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "TypeScript", logo: typescriptLogo },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "Compass", logo: mcLogo },
      { name: "Vercel", logo: vercelLogo },
      { name: "Netlify", logo: netlifyLogo },
      { name: "Figma", logo: figmaLogo },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: webcryptLogo,
    role: "Fullstack Developer",
    company: "WebCrypt Thec",
    date: "Aug 2023 - Present",
    desc: "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React JS",
      "TypeScript",
      "Node JS",
      "express js",
      "Tailwind CSS",
      "MongoDb",
      "Redux",
      " Next Js",
    ],
  },
];

export const education = [
  {
    id: 0,
    img: bcsCollage_Logo,
    school: "BCS College, PandharPur",
    date: "Oct 2019 - Mar 2022",
    grade: "A",
    desc: " I completed my Bachelor's degree in Computer Science (B.Sc.) from BCS College, Pandharpur. Throughout my studies, I developed a strong understanding of programming, Data Structures and Algorithms, Web Development, and Database Management Systems. I gained practical experience in software development and worked on projects that helped me apply my technical knowledge to real-world problems, building a strong foundation for my career as a MERN Stack Developer.",
  },
  {
    id: 1,
    img: JuniorCollageLogo,
    school: "New English School & jr.college Ghoti",
    date: "Apr 2021 - March 2022",
    grade: "64.50%",
    desc: "I completed my class 12 education from New English School jr.college ghoti,  pune, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
    degree: "CBSE(XII) - PCM with Computer Science",
  },
  {
    id: 2,
    img: JuniorCollageLogo,
    school: "New English School  Ghoti",
    date: "Apr 2019 - March 2020",
    grade: "83%",
    desc: "I completed my class 10 education from New English School, pune, under the CBSE board, where I studied Science with Computer.",
    degree: "CBSE(X), Science with Computer Application",
  },
];

export const projects = [
  {
    id: 0,
    title: "GitHub Profile Detective",
    description:
      "A powerful and user-friendly React.js application designed to uncover and showcase detailed GitHub profile information. Simply enter a GitHub username, and the app fetches comprehensive data, including profile stats, repositories, followers, and contributions. The intuitive interface ensures a seamless experience, making it a must-visit tool for developers and recruiters.",
    image: githubDetectiveLogo,
    tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
    github: "https://github.com/student-chetan3300/Github_Profile_Search",
    webapp: "https://githubprofiledetective.netlify.app/",
  },
  {
    id: 1,
    title: "Zoom Meeting Clone",
    description:
      "A full-stack video conferencing application inspired by Zoom. Users can register, log in, create or join meetings using a unique meeting code, and communicate through real-time video and audio calls. The application also supports screen sharing, real-time chat, and meeting history.",
    image: zoomLogo,
    tags: [
      "React JS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "WebRTC",
      "JavaScript",
      "HTML",
      "CSS",
      "Material UI",
      "jwt",
    ],
    github: "https://github.com/codingmastr/CSPrep",
    webapp: "",
  },
  {
    id: 2,
    title: "Login From ",
    description:
      "A secure MERN Stack authentication application featuring user registration, login, email verification, and Google OAuth authentication. Includes JWT-based authentication, protected routes, OTP verification, forgot password, and password reset functionality with a responsive React frontend.",
    image: mernAuthLogo,
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Passport.js",
      "Google OAuth",
      "Bootstrap",
      "Nodemailer",
      "Bcrypt.js",
    ],
    github: "https://github.com/manojbhosale007/MERN-AUTH",
    webapp: "",
  },
  {
    id: 3,
    title: "Github Clone",
    description:
      "A full-stack GitHub-inspired application that allows users to create and manage repositories, upload and track files, manage commits, and collaborate on projects. It includes user authentication, repository management, issue tracking, and Git-like commands for version control. AWS S3 is used for storing repository commits.",
    image: github_clone_Logo,
    tags: [
      "React JS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "AWS S3",
      "Socket.IO",
      "JWT Authentication",
      "Git",
      "Primer React",
      "Axios",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    github: "https://github.com/manojbhosale007/Github-Clone",
    webapp: "",
  },
  {
    id: 4,
    title: "Zerodha Clone",
    description:
      "A full-stack stock trading application inspired by Zerodha. It includes a React landing website and trading dashboard with market watchlist, holdings, positions, orders, funds, and buy-order functionality. The backend uses Express.js and MongoDB to manage stock holdings, positions, and orders.",
    image: zerodhaLogo,
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Material UI",
      "Chart.js",
      "Axios",
      "React Router",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    github: "https://github.com/student-chetan3300/Zerodha-Clone",
    webapp: "",
  },
  {
    id: 5,
    title: "Airbnb Clone",
    description:
      "A full-stack accommodation listing platform inspired by Airbnb. Users can register, log in, explore property listings, create new listings, upload images, edit and delete their own listings.",
    image: AirbnbLogo,
    tags: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "EJS",
      "Passport.js",
      "Cloudinary",
      "Multer",
      "Bootstrap 5",
      "Joi",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    github: "https://github.com/student-chetan3300/Airbnb",
    webapp: "",
  },
  {
    id: 6,
    title: "My Portfolio",
    description:
      "A modern and responsive personal portfolio website designed to showcase professional experience, technical skills, projects, and educational background. It features an interactive homepage, categorized technical skills, detailed project showcases, professional experience timelines, and a contact section. The portfolio provides an elegant user interface with smooth animations and an easy navigation experience, helping recruiters and clients explore the developer's work and expertise.",
    image: portfolioLogo,
    tags: ["React JS", "html", "css", "bootstrap"],
    github: "https://github.com/student-chetan3300/myPortfolio.git",
    webapp: "",
  },
  {
    id: 7,
    title: "API CRUD OPerations",
    description:
      "A responsive CRUD (Create, Read, Update, Delete) application developed using React.js with built-in API operations to manage data efficiently. It allows users to create, view, update, and delete records through an interactive user interface. The application uses React Hooks and API integration to handle data operations, manage component states, and dynamically update the UI without requiring a separate backend.",

    image: crudOprationsLogo,
    tags: ["React JS", "API", "CSS", "Javascript", "axios"],
    github: "https://github.com/manojbhosale007/Curd_Operations",
    webapp: "",
  },
];