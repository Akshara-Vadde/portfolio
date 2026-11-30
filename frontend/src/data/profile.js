// Single source of truth for all personal data.
// Update this file — every component reads from it.

export const profile = {
  name: "AKSHARA VADDE",
  avatar: "/profile.jpg",
  role: "Frontend Developer | Cybersecurity Enthusiast",
  tagline: "Building responsive, user-friendly web experiences with clean code and modern technologies.",
  location: "Guntur, Andhra Pradesh, India",
  email: "akshara1.vadde@gmail.com",
  github: "https://github.com/Akshara-Vadde/",
  linkedin: "https://www.linkedin.com/in/akshara-vadde-96b37a375",
  resume: "/resume.pdf",
};

export const about = {
  paragraphs: [
    `Hello, I'm AKSHARA! 👋

I'm a passionate Web Developer with advanced coding skills and a strong interest in technology. I have knowledge of Computer Networking and Cybersecurity, and I'm continuously expanding my skills in these fields.`,

    `Currently, I'm exploring Networking and Ethical Hacking, developing my expertise in cybersecurity and learning new technologies to build secure, efficient, and innovative digital solutions.

I'm always eager to learn, improve, and take on new challenges in the world of technology.`,
  ],
};

export const education = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "ACHARYA NAGARJUNA UNIVERSITY",
    location: "Nagarjuna Nagar, Andhra Pradesh, India",
    start: "2026",
    end: "2029",
    highlights: [
      "Developing strong technical skills in web development and programming.",
      "Building responsive and user-friendly websites using modern web technologies.",
      "Exploring computer networking, cybersecurity, and ethical hacking.",
      "Continuously improving problem-solving and software development skills.",
    ],
  },
  {
    degree: "Diploma in Computer Engineering",              
    institution: "MBTS Government Polytechnic,Nallapadu.",
    location: "Nallapadu,GUNTUR",
    start: "2023",
    end: "2026",
    grade: "95.5%",              
    highlights: [
      "Gained theoretical and practical knowledge in core subjects.",
      "Completed an internship in Hyderabad at Thoughtworks in Full Stack Development.",
      "Developed an understanding of frontend and backend technologies, database management, and application development.",
      "Improved teamwork, communication, analytical thinking, and project management skills.",
    ],
  },
];

export const skills = {
  Frontend: [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React.js",
    "Responsive Web Design",
  ],

  Backend: [
    "Node.js",
    "Python",
  ],

  Networking: [
    "Computer Networking",
    "Network Fundamentals",
    "TCP/IP",
    "DNS",
  ],

  Cybersecurity: [
    "Cybersecurity Fundamentals",
    "Ethical Hacking ",
    "Network Security",
  ],

  Tools: [
    "Git",
    "GitHub",
    "VS Code",
  ],
};
