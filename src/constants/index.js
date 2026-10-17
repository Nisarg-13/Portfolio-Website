const navLinks = [
    {
        name: "Projects",
        sectionId: "showcase",
    },
    {
        name: "Skills",
        sectionId: "skills",
    },
    {
        name: "Experience",
        sectionId: "experience",
    }
];

const words = [
    {text: "Ideas", imgPath: "/images/ideas.svg"},
    {text: "Concepts", imgPath: "/images/concepts.svg"},
    {text: "Designs", imgPath: "/images/designs.svg"},
    {text: "Code", imgPath: "/images/code.svg"},
    {text: "Ideas", imgPath: "/images/ideas.svg"},
    {text: "Concepts", imgPath: "/images/concepts.svg"},
    {text: "Designs", imgPath: "/images/designs.svg"},
    {text: "Code", imgPath: "/images/code.svg"},
];

// const counterItems = [
//     {value: 15, suffix: "+", label: "Years of Experience"},
//     {value: 200, suffix: "+", label: "Satisfied Clients"},
//     {value: 108, suffix: "+", label: "Completed Projects"},
//     {value: 90, suffix: "%", label: "Client Retention Rate"},
// ];

const counterItems = [
    {value: 10, suffix: "+", label: "Technologies Mastered"},
    {value: 100, suffix: "%", label: "Commitment to Learning"},
    {value: 15, suffix: "+", label: "Hands-On Projects Built"},
    {value: 5, suffix: "+", label: "Self-Paced Courses Finished"},
];

const logoIconsList = [
    {
        imgPath: "/images/logos/TatvaSoft.png",
    },
    {
        imgPath: "/images/logos/CasePoint.png",
    }
];

const abilities = [
    {
        imgPath: "/images/creativity.png",
        title: "Innovative Thinking",
        desc: "Bringing fresh ideas and creative solutions to every project challenge.",
    },
    {
        imgPath: "/images/Adaptability.png",
        title: "Adaptability",
        desc: "Quickly adjusting to new requirements, tools, or changes in direction.",
    },
    {
        imgPath: "/images/problem-solving.png",
        title: "Problem Solving",
        desc: "Finding efficient, scalable solutions to complex development issues.",
    },
];

const techStackImgs = [
    {
        name: "React Developer",
        imgPath: "/images/logos/react.png",
    },
    {
        name: "Python Developer",
        imgPath: "/images/logos/python.svg",
    },
    {
        name: "Backend Developer",
        imgPath: "/images/logos/node.png",
    },
    {
        name: "Interactive Developer",
        imgPath: "/images/logos/three.png",
    },
    {
        name: "Project Manager",
        imgPath: "/images/logos/git.svg",
    },
];

const techStackIcons = [
    {
        name: "React Developer",
        modelPath: "/models/react_logo-transformed.glb",
        scale: 1,
        rotation: [0, 0, 0],
    },
    {
        name: "Python Developer",
        modelPath: "/models/python-transformed.glb",
        scale: 0.8,
        rotation: [0, 0, 0],
    },
    {
        name: "Backend Developer",
        modelPath: "/models/node-transformed.glb",
        scale: 5,
        rotation: [0, -Math.PI / 2, 0],
    },
    {
        name: "Interactive Developer",
        modelPath: "/models/three.js-transformed.glb",
        scale: 0.05,
        rotation: [0, 0, 0],
    },
    {
        name: "Project Manager",
        modelPath: "/models/git-svg-transformed.glb",
        scale: 0.05,
        rotation: [0, -Math.PI / 4, 0],
    },
];

const expCards = [
    {
        review: "At EVER, I work as an AI Software Engineer, building agentic AI workflows and backend services for a healthcare platform. I focus on turning unstructured health data into reliable, privacy-conscious AI features and on keeping production releases dependable.",
        imgPath: "",
        logoPath: "/images/EVER.jpg",
        title: "AI Software Engineer",
        date: "September 2026 - Present · Full-time",
        responsibilities: [
            "Design and build agentic AI workflows and backend services with Python, FastAPI and the OpenAI Agents SDK, including retrieval-augmented generation with tool calling.",
            "Extend EVER Precision with agentic workflows that generate personalized analysis reports automatically.",
            "Develop document-processing pipelines that use OCR and LLM-based extraction to turn unstructured health documents into structured, validated data.",
            "Implement privacy protections across AI pipelines, including PII scrubbing, so sensitive health data is anonymized before LLM processing.",
            "Own deployments and reliability on AWS (ECS Fargate, RDS, S3) with Docker, Terraform and GitHub Actions, shipping production releases twice weekly.",
        ],
    },
    {
        review: "I joined EVER as a part-time Software Developer, building full-stack web and mobile features for a patient-facing healthcare platform and taking larger features from idea to production.",
        imgPath: "",
        logoPath: "/images/EVER.jpg",
        title: "Software Developer",
        date: "September 2025 - August 2026 · Part-time",
        responsibilities: [
            "Built EVER Precision end to end, a personalized health-analysis feature spanning the web platform, API and AI services, from product recommendations and membership management to results and practitioner workflows, and shipped it to production.",
            "Developed full-stack features for a patient-facing healthcare platform with Next.js, React, TypeScript, Node.js, Prisma and PostgreSQL, covering onboarding, user engagement, chat and practitioner workflows.",
            "Built and shipped features for the React Native (Expo) mobile app on iOS and Android, including onboarding, localization and error monitoring.",
            "Implemented subscription billing and pricing plans with Stripe, and integrated Shopify and HubSpot for commerce and CRM.",
            "Built a product evaluation and scoring engine that rates healthcare products using automated evidence extraction.",
        ],
    },
    {
        review: "TalentHub is an internal recruitment system that automated and streamlined hiring workflows. I played a key role in both backend and frontend development, ensuring scalability and efficiency throughout the platform.",
        imgPath: "",
        logoPath: "/images/Casepoint.jpg",
        title: "Software Developer",
        date: "January 2024 - June 2024",
        responsibilities: [
            "Built scalable recruitment modules using .NET Core and PostgreSQL for seamless HR and interviewer workflows.",
            "Integrated Redis, RabbitMQ, and Elasticsearch to enhance performance, messaging, and search capabilities.",
            "Collaborated with UI/UX teams to deliver responsive, user-friendly interfaces using Kendo UI.",
        ],
    },
    {
        review: "Book Store Application is a role-based e-commerce platform for buying and selling books online. I led the frontend development, focusing on building a responsive interface and delivering a smooth user experience across all user roles.",
        imgPath: "",
        logoPath: "/images/Tatvasoft.jpg",
        title: "Software Developer",
        date: "July 2023 – August 2023",
        responsibilities: [
            "Designed and developed responsive user interfaces using React.js and Bootstrap.",
            "Implemented dynamic components and user flows for buyers, sellers, and admins with role-based access.",
            "Collaborated with backend developers to integrate APIs and ensure seamless data interaction.",
        ],
    }
];

const expLogos = [
    {
        name: "logo1",
        imgPath: "/images/logo1.png",
    },

    {
        name: "logo2",
        imgPath: "/images/logo2.png",
    },
    {
        name: "logo3",
        imgPath: "/images/logo3.png",
    },
];

const socialImgs = [
    {
        name: "linkedin",
        url: "https://www.linkedin.com/in/nisargkumarpatel/",
        imgPath: "/images/linkedin.png",
    },
    {
        name: "gmail",
        url: "mailto:patelnisargkumar1309@gmail.com",
        imgPath: "/images/gmail.png",
    },
    {
        name: "github",
        url: "https://github.com/Nisarg-13",
        imgPath: "/images/github.png",
    },
];

export {
    words,
    abilities,
    logoIconsList,
    counterItems,
    expCards,
    expLogos,
    socialImgs,
    techStackIcons,
    techStackImgs,
    navLinks,
};
