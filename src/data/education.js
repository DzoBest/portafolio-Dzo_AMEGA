import rouenLogo from "../assets/logos/logo-universite-rouen.png";
import utbmLogo from "../assets/logos/logo-utbm.png";
import eplLogo from "../assets/logos/logo-epl.png";
import datacampLogo from "../assets/logos/logo-datacamp.png";
import pixLogo from "../assets/logos/logo-pix.png";
import dclicLogo from "../assets/logos/logo-dclic.png";
import openclassroomsLogo from "../assets/logos/logo-openclassroom.png";

const formations = [
  {
    type: "formation",
    school: "Université de Rouen Normandie",
    logo: rouenLogo,
    degree: "Master Génie Informatique & Logiciel (GIL)",
    degreeEn: "Master’s Degree in Computer and Software Engineering (GIL)",
    field: "Génie informatique",
    fieldEn: "Computer and software engineering",
    startDate: "2026",
    endDate: "Présent",
    endDateEn: "Present",
    current: true,
    location: "Rouen, France",
    highlights: [
      "Formation orientée conception, architecture et développement logiciel.",
      "Travaux autour du backend, des données et des systèmes distribués.",
    ],
    highlightsEn: [
      "Studies focused on software design, architecture and development.",
      "Coursework and projects in backend development, data and distributed systems.",
    ],
    tags: ["Java", "Python", "SQL", "Docker", "Architecture logicielle"],
  },
  {
    type: "formation",
    school: "Université de Technologie de Belfort-Montbéliard",
    logo: utbmLogo,
    degree: "Échange universitaire en informatique",
    degreeEn: "Academic exchange in Computer Science",
    field: "Informatique",
    fieldEn: "Computer Science",
    startDate: "Août 2024",
    startDateEn: "August 2024",
    endDate: "Janvier 2025",
    endDateEn: "January 2025",
    location: "Belfort, France",
    highlights: [
      "Expérience académique internationale en environnement d’ingénierie.",
      "Approfondissement des bases scientifiques et techniques de l’informatique.",
    ],
    highlightsEn: [
      "International academic experience in an engineering environment.",
      "Advanced study of the scientific and technical foundations of computer science.",
    ],
    tags: ["Informatique", "Développement", "Échange international"],
  },
  {
    type: "formation",
    school: "École Polytechnique de Lomé",
    logo: eplLogo,
    degree: "Diplôme universitaire en Informatique et Systèmes",
    degreeEn: "University Diploma in Computer Science and Systems",
    field: "Informatique et systèmes",
    fieldEn: "Computer science and systems",
    startDate: "2022",
    endDate: "2025",
    location: "Lomé, Togo",
    role: "Délégué de promotion",
    roleEn: "Class representative",
    roleDates: "Novembre 2022 – Août 2024",
    roleDatesEn: "November 2022 – August 2024",
    highlights: [
      "Formation en informatique, développement logiciel et systèmes.",
      "Représentation des étudiants auprès de l’équipe pédagogique.",
    ],
    highlightsEn: [
      "Studies in computer science, software development and systems.",
      "Represented students with the academic teaching team.",
    ],
    tags: ["Python", "Java", "Bases de données", "Développement web"],
  },
];

const certifications = [
  {
    type: "certification",
    school: "DataCamp",
    logo: datacampLogo,
    degree: "Data Engineer Associate",
    degreeEn: "Data Engineer Associate",
    date: "2026",
    dateEn: "2026",
  },
  {
    type: "certification",
    school: "DataCamp",
    logo: datacampLogo,
    degree: "Python Developer Associate",
    degreeEn: "Python Developer Associate",
    date: "2026",
    dateEn: "2026",
  },
  {
    type: "certification",
    school: "DataCamp",
    logo: datacampLogo,
    degree: "Data Engineer in Python & SQL for Database Administrators",
    degreeEn: "Data Engineer in Python & SQL for Database Administrators",
    date: "2026",
    dateEn: "2026",
  },
  {
    type: "certification",
    school: "DataCamp",
    logo: datacampLogo,
    degree: "Professional Data Engineer",
    degreeEn: "Professional Data Engineer",
    date: "Depuis mars 2026",
    dateEn: "In progress since March 2026",
    inProgress: true,
  },
  {
    type: "certification",
    school: "Pix",
    logo: pixLogo,
    degree: "Niveau Avancé 1",
    degreeEn: "Advanced Level 1",
    date: "Mars 2026",
    dateEn: "March 2026",
  },
  {
    type: "certification",
    school: "Organisation internationale de la Francophonie",
    logo: dclicLogo,
    degree: "Développement Web et Mobile",
    degreeEn: "Web and Mobile Development",
    date: "Septembre 2025",
    dateEn: "September 2025",
  },
  {
    type: "certification",
    school: "OpenClassrooms",
    logo: openclassroomsLogo,
    degree: "C, Python, Java & initiation à l’intelligence artificielle",
    degreeEn: "C, Python, Java & Introduction to Artificial Intelligence",
    date: "2024",
    dateEn: "2024",
  },
];

export { formations, certifications };
