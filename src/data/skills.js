import { TbTopologyStar3 } from "react-icons/tb";

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

/**
 * icon:   image URL            (devicon)
 * Icon:   react-icons component (when no logo exists, e.g. Microservices)
 * invert: true for black logos so they stay visible in dark mode
 */
const skills = [
  { name: "HTML5", icon: `${DEVICON}/html5/html5-original.svg` },
  { name: "CSS3", icon: `${DEVICON}/css3/css3-original.svg` },
  { name: "Tailwind", icon: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
  { name: "JavaScript", icon: `${DEVICON}/javascript/javascript-original.svg` },
  { name: "React", icon: `${DEVICON}/react/react-original.svg` },
  { name: "Angular", icon: `${DEVICON}/angular/angular-original.svg` },
  { name: "Java", icon: `${DEVICON}/java/java-original.svg` },
  { name: "Spring Boot", icon: `${DEVICON}/spring/spring-original.svg` },
  { name: ".NET", icon: `${DEVICON}/dot-net/dot-net-original.svg` },
  { name: "Microservices", Icon: TbTopologyStar3, color: "#1b9b8e" },
  { name: "Node JS", icon: `${DEVICON}/nodejs/nodejs-original.svg` },
  { name: "MongoDB", icon: `${DEVICON}/mongodb/mongodb-original.svg` },
  { name: "MySQL", icon: `${DEVICON}/mysql/mysql-original.svg` },
  { name: "GitHub", icon: `${DEVICON}/github/github-original.svg`, invert: true },
  { name: "IntelliJ IDEA", icon: `${DEVICON}/intellij/intellij-original.svg` },
  { name: "VS Code", icon: `${DEVICON}/vscode/vscode-original.svg` },
  { name: "Canva", icon: `${DEVICON}/canva/canva-original.svg` },
];

export default skills;
