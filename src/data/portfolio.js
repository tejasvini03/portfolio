// All the text on the site lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Tejasvini Shelke",
  role: "Software Developer",
  intro:
    "I build responsive web applications with Angular, C# and ADO.NET, from the screen people use down to the database behind it.",
  buildsWith: ["Angular", "C#", "ADO.NET", "SQL", "JavaScript"],
  location: "Kolhapur, India",
  phone: "+91 8766742282",
  phoneHref: "tel:+918766742282",
  email: "tejasvinishelke91@gmail.com",
  linkedin: "https://www.linkedin.com/in/tejasvini-shelke-40877b26a/",
  hackerrank: "https://www.hackerrank.com/profile/tejasvinishelke1",
  github: "https://github.com/tejasvini03",
};

export const about = {
  lead: "Computer Science and Engineering graduate, now a Software Developer at Zestorm Technology.",
  body: "I work across the stack: dynamic Angular interfaces, database connectivity and the data operations between them. I learn new technologies quickly and care about software that is efficient, scalable and easy to use.",
};

export const stats = [
  { value: 8.63, decimals: 2, label: "CGPA, B.Tech Computer Science and Engineering" },
  { value: 9, suffix: " months", label: "Paid internship that led to a Software Developer role" },
  { value: 3, suffix: " companies", label: "Worked with since 2022, in web and mobile development" },
];

export const skillGroups = [
  { title: "Programming languages", items: ["C#", "C++", "SQL"] },
  { title: "Web development", items: ["Angular", "JavaScript", "HTML", "CSS"] },
  { title: "Frameworks and tools", items: ["ADO.NET", "Bootstrap"] },
  { title: "Fundamentals", items: ["Data structures", "Algorithms"] },
];

export const experience = [
  {
    company: "Zestorm Technology Pvt. Ltd.",
    place: "Pune, Maharashtra",
    role: "Software Developer",
    dates: "October 2026 – Present",
    current: true,
    points: [
      "Promoted to Software Developer after completing a 9-month internship.",
      "Own the Account section of the DFPCL Dealer Portal, building dynamic Angular interfaces and handling database connectivity and data operations with ADO.NET.",
      "Deliver bug fixes, feature enhancements and ongoing application maintenance.",
    ],
  },
  {
    company: "Zestorm Technology Pvt. Ltd.",
    place: "Pune, Maharashtra",
    role: "Software Developer Intern",
    dates: "January 2026 – September 2026",
    points: [
      "Completed a 9-month paid internship working hands-on with Angular and ADO.NET.",
      "Worked mainly on the Account section of the DFPCL Dealer Portal, along with bug fixing and feature enhancements.",
    ],
  },
  {
    company: "Platominds Services Software Company",
    place: "Kolhapur, Maharashtra",
    role: "Software Development Intern",
    dates: "June 2024 – July 2024",
    points: [
      "Contributed to a mobile application built with Flutter and Dart, with Firebase as the backend.",
      "Worked with Flutter widgets, navigation and state management to enhance app functionality.",
    ],
    link: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7300361234288152577/",
  },
  {
    company: "Wolfox Services Software Company",
    place: "Kolhapur, Maharashtra",
    role: "Front-End Developer Intern",
    dates: "August 2022",
    points: [
      "Developed responsive web applications using HTML, CSS and JavaScript.",
      "Improved UI design and ensured cross-browser compatibility.",
    ],
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7299827596748283905/",
  },
];

// art: which small drawing to show (see components/ProjectArt.jsx)
export const projects = [
  {
    title: "DFPCL Dealer Portal",
    art: "portal",
    featured: true,
    text: "The Account section of a dealer-facing portal: dynamic Angular interfaces, ADO.NET data-access logic, bug fixes and feature enhancements.",
    tech: ["Angular", "ADO.NET", "C#", "SQL"],
    note: "Professional work at Zestorm Technology",
  },
  {
    title: "Smart QR Code Projects",
    art: "qr",
    wide: true,
    text: "Scan a QR code and the right page opens. Each project below is live.",
    items: [
      { title: "Student ID System", text: "Quick identification and secure access for playgroup students.", href: "https://student-management-2-teal.vercel.app/" },
      { title: "Mango Tree Guide", text: "Tree identification with detailed information for visitors.", href: "https://mongo-tree.vercel.app/" },
      { title: "Pudina Plant Guide", text: "A scannable guide to the Pudina (mint) plant.", href: "https://pudina-zeta.vercel.app/" },
      { title: "Brother Chinese Center", text: "A QR code system for the Brother Chinese Center.", href: "https://brother-s-chinese-center.vercel.app/" },
    ],
  },
  {
    title: "Web-Based Placement Portal",
    art: "placement",
    text: "Company profiles, job postings and analytics dashboards for campus placements. In progress, as Front-End Developer.",
    tech: ["HTML", "CSS", "JavaScript"],
    code: "https://github.com/tejasvini03/E-placement-Cell",
  },
  {
    title: "E-Restaurant Website",
    art: "restaurant",
    text: "A responsive website for online ordering and menu management, built as Front-End Developer.",
    tech: ["HTML", "CSS", "Bootstrap"],
    code: "https://github.com/tejasvini03/E-reataurant/tree/main/project_sy/project_sy",
  },
  {
    title: "RFID Student Attendance",
    art: "rfid",
    text: "A responsive interface connected to a database for real-time attendance, with NodeMCU hardware integration.",
    tech: ["HTML", "CSS", "JavaScript", "NodeMCU"],
    code: "https://github.com/tejasvini03/Student-Attendenace-System",
  },
  {
    title: "Flood Relief Allocation",
    art: "flood",
    text: "Real-time matching of relief resources to affected areas, with a web dashboard and a mobile app.",
    tech: ["React", "Flutter", "Node.js", "MongoDB"],
    code: "https://github.com/tejasvini03/flood-relief-system",
  },
];

export const education = [
  {
    title: "B.Tech, Computer Science and Engineering",
    place: "Sharad Institute of Technology, Yadrav",
    score: "8.63",
    unit: "CGPA",
    year: "2026",
  },
  {
    title: "Higher Secondary Certificate (HSC)",
    place: "Gopal Krishna Gokhale College, Kolhapur",
    score: "77.33%",
    year: "2020",
  },
  {
    title: "Secondary School Certificate (SSC)",
    place: "Chattrapati Shahu Vidyalaya, Kolhapur",
    score: "80.60%",
  },
];

export const achievements = [
  { medal: "gold", title: "Gold Badge in SQL", text: "HackerRank, for database querying", href: profile.hackerrank },
  { medal: "silver", title: "Silver Badge in Problem Solving", text: "HackerRank, for algorithmic skills", href: profile.hackerrank },
  { medal: "orange", title: "C++ Certification", text: "Fundamental programming skills" },
];

export const leadership = [
  {
    title: "Event Coordinator",
    points: [
      "2022–2023: Presented at Paper Presentation competitions.",
      "2023–2024: Coordinated a Speech Competition, managing logistics and participant engagement.",
      "2024–2025: Organized a Coding Competition, including problem setting and platform management.",
    ],
  },
  {
    title: "Committee Member, Coding Club",
    points: [
      "Planned and ran coding events, workshops and peer-to-peer learning sessions.",
      "Organized weekly coding tests to strengthen problem-solving skills.",
      "Shared daily coding and aptitude questions to keep the community engaged.",
    ],
  },
];
