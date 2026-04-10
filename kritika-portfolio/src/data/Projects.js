import auntrosies1 from "../assets/projects/auntrosies-1.png";
import auntrosies2 from "../assets/projects/auntrosies-2.png";
import auntrosies3 from "../assets/projects/auntrosies-3.png";

import mainframe1 from "../assets/projects/mainframe-1.png";
import mainframe2 from "../assets/projects/mainframe-2.png";
import mainframe3 from "../assets/projects/mainframe-3.png";

import roamly1 from "../assets/projects/roamly-1.png";
import roamly2 from "../assets/projects/roamly-2.png";
import roamly3 from "../assets/projects/roamly-3.png";
import roamly4 from "../assets/projects/roamly-4.png";

import showcase1 from "../assets/projects/showcase-1.png";
import showcase2 from "../assets/projects/showcase-2.png";
import showcase3 from "../assets/projects/showcase-3.png";
import showcase4 from "../assets/projects/showcase-4.png";

export const projects = [
    {
        id: 1,
        title: "Hospital Management System Database",
        subtitle: "PostgreSQL / SQL / Database Design",
        link: "",
        github: "",
        description:
            "Designed and implemented a comprehensive hospital management database to support patient records, treatments, laboratory tests, and billing processes. The system was structured to improve how information is stored, connected, and accessed across different functional areas. The database was normalized up to Third Normal Form (3NF) to reduce redundancy and improve maintainability, while enforcing relationships using foreign key constraints. Security and reliability were also considered through PostgreSQL features such as role-based access control, encryption support, and ACID compliance. I also used triggers and stored procedures to automate important business logic such as treatment cost calculations and patient status updates.",
        reflection:
            "This project strengthened my ability to analyze complex requirements and translate them into a structured technical solution. I developed a deeper understanding of normalization, relational design, and data integrity, as well as how databases support real-world operations. It reflects my ability to think critically, design scalable systems, and implement solutions that are efficient, secure, and reliable.",
        skills: [
            "PostgreSQL",
            "SQL",
            "3NF Normalization",
            "Database Design",
            "Triggers",
            "Stored Procedures",
            "Foreign Key Constraints",
            "Data Integrity"
        ],
        images: []
    },
    {
        id: 2,
        title: "Roamly",
        subtitle: "Web Application / Front-End Development",
        link: "https://roamly-sable.vercel.app",
        github: "https://github.com/amalbaradia/roamly-capstone.git",
        description:
            "Roamly is a travel-focused web application designed to present destinations and travel-related information through a clean, user-friendly interface. The project focused on organizing content effectively, building a clear layout, and creating a smooth browsing experience that allows users to explore information easily.",
        reflection:
            "This project helped me strengthen my front-end development skills and think more critically about user experience. I learned how to structure components, organize content, and design an interface that is both functional and intuitive. It also reflects my ability to build applications that balance usability, design, and technical implementation, which is essential in real-world software development.",
        skills: [
            "React",
            "JavaScript",
            "UI Design",
            "Component Structure",
            "Responsive Design",
            "Frontend Development"
        ],
        images: [roamly1, roamly2, roamly3, roamly4]
    },
    {
        id: 3,
        title: "Aunt Rosie’s Homemade Pie and Preserves Database",
        subtitle: "Database Project / Business Rules / Data Modeling",
        link: "https://aunt-rosies-final-project.vercel.app",
        github: "https://github.com/KritikaKapri/AuntRosiesFinalProject.git",
        description:
            "Created a database solution for Aunt Rosie’s Homemade Pie and Preserves to organize business information in a more structured and efficient way. The project focused on translating small-business data requirements into a relational design that could support organized data storage, easier tracking, and more consistent information management.",
        reflection:
            "This project strengthened my skills in data modeling, business rules analysis, and practical database design. I learned how to take operational requirements from a business setting and convert them into entities, relationships, and organized data structures. It reflects my ability to create technical solutions that are both practical and aligned with real business needs.",
        skills: [
            "SQL",
            "Database Design",
            "Data Modeling",
            "Business Analysis",
            "Documentation",
            "Relational Design"
        ],
        images: [auntrosies1, auntrosies2, auntrosies3]
    },
    {
        id: 4,
        title: "Product Showcase Website",
        subtitle: "Next.js / Contentful / Front-End Development",
        link: "",
        github: "https://github.com/amalbaradia/Product-Showcase-Web-Application",
        description:
            "Built a product showcase website using Next.js and Contentful to present products in a clean, responsive, and content-managed interface. The project focused on combining front-end development with a headless CMS so that content could be managed efficiently while maintaining a polished and professional user experience.",
        reflection:
            "Through this project, I gained hands-on experience working with a modern front-end framework and a headless CMS in the same application. I learned more about dynamic content management, responsive design, and scalable page structure. It reflects my ability to work with current web technologies and build solutions that are both user-friendly and maintainable.",
        skills: [
            "Next.js",
            "Contentful",
            "React",
            "Responsive Design",
            "Frontend Development",
            "CMS Integration"
        ],
        images: [showcase1, showcase2, showcase3, showcase4]
    },
    {
        id: 5,
        title: "Mainframe Order and Invoice Processing System",
        subtitle: "COBOL / CICS / VSAM / JCL / BMS",
        link: "",
        github: "",
        description:
            "Developed a multi-part order and invoice processing system in a mainframe environment using COBOL, CICS, VSAM, JCL, and BMS maps. The system validated customer and product data, generated invoices, maintained control files, and supported both transaction processing and inquiry functionality. The project required structured validation logic, file handling, browsing through records, and careful management of program flow in an enterprise environment.",
        reflection:
            "This project challenged me to work with unfamiliar enterprise technologies and significantly strengthened my problem-solving and debugging skills. I learned how large-scale systems process transactions, manage data flow, and maintain structure across multiple programs. It reflects my adaptability, attention to detail, and ability to quickly learn complex systems while building accurate and organized solutions in a professional environment.",
        skills: [
            "COBOL",
            "CICS",
            "VSAM",
            "JCL",
            "BMS Maps",
            "Validation Logic",
            "Debugging",
            "Enterprise Systems"
        ],
        images: [mainframe1, mainframe2, mainframe3]
    }
];