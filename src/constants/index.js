import { asset } from '../utils/assetPath.js';

const navLinks = [
    {
        id: 1,
        name: "Projects",
        type: "finder",
    },
    {
        id: 3,
        name: "Contact",
        type: "contact",
    },
    {
        id: 4,
        name: "Resume",
        type: "resume",
    },
];

const navIcons = [
    {
        id: 1,
        img: asset("/icons/wifi.svg"),
    },
    {
        id: 2,
        img: asset("/icons/search.svg"),
    },
    {
        id: 3,
        img: asset("/icons/user.svg"),
    },
    {
        id: 4,
        img: asset("/icons/mode.svg"),
    },
];

const dockApps = [
    {
        id: "finder",
        name: "Portfolio",
        icon: "finder.png",
        canOpen: true,
    },
    {
        id: "gallery",
        name: "Gallery",
        icon: "photos.png",
        canOpen: true,
    },
    {
        id: "video",
        name: "Videos",
        icon: "quicktime.png",
        canOpen: true,
    },
    {
        id: "contact",
        name: "Contact",
        icon: "contact.png",
        canOpen: true,
    },
    {
        id: "terminal",
        name: "Skills",
        icon: "terminal.png",
        canOpen: true,
    },
    {
        id: "trash",
        name: "Archive",
        icon: "trash.png",
        canOpen: true,
    },
];


const techStack = [
    {
        category: "Languages",
        items: ["Java", "Python", "JavaScript", "TypeScript", "SQL"],
    },
    {
        category: "Frontend Development",
        items: ["React.js", "Next.js", "Tailwind CSS", "Astro"],
    },
    {
        category: "Backend Development",
        items: ["FastAPI", "Node.js", "REST APIs"],
    },
    {
        category: "AI/ML",
        items: ["Machine Learning", "Natural Language Processing (NLP)", "Generative AI", "Large Language Models (LLMs)"],
    },
    {
        category: "Databases",
        items: ["PostgreSQL", "MySQL", "Firebase"],
    },
    {
        category: "Tools & Technologies",
        items: ["Git", "GitHub", "Docker", "Postman"],
    },
];


const socials = [
    {
        id: 1,
        text: "GitHub",
        icon: asset("/icons/github.svg"),
        bg: "#24292e",
        link: "https://github.com/divyapradeshi-dotcom",
    },
    {
        id: 2,
        text: "LinkedIn",
        icon: asset("/icons/linkedin.svg"),
        bg: "#0a66c2",
        link: "https://www.linkedin.com/in/divya-pradeshi-a676a6330",
    },
    {
        id: 3,
        text: "Instagram",
        icon: asset("/icons/instagram.svg"),
        bg: "#e1306c",
        link: "https://www.instagram.com/_.divyaa.x._/",
    },
    {
        id: 4,
        text: "Email",
        icon: asset("/icons/mail.svg"),
        bg: "#6b7280",
        link: "mailto:divyapradeshi@gmail.com",
    },
];


const photosLinks = [
    {
        id: 1,
        icon: asset("/icons/gicon1.svg"),
        title: "Library",
    },
    {
        id: 2,
        icon: asset("/icons/gicon2.svg"),
        title: "Memories",
    },
    {
        id: 3,
        icon: asset("/icons/file.svg"),
        title: "Places",
    },
    {
        id: 4,
        icon: asset("/icons/gicon4.svg"),
        title: "People",
    },
    {
        id: 5,
        icon: asset("/icons/gicon5.svg"),
        title: "Favorites",
    },
];

const gallery = [
    {
        id: 1,
        img: asset("/images/gal1.png"),
    },
    {
        id: 2,
        img: asset("/images/gal2.png"),
    },
    {
        id: 3,
        img: asset("/images/Divya1.jpeg"),
    },
];

const videos = [
    {
        id: 1,
        title: "KIX",
        videoSrc: asset("/project_vedio/Video Project.mp4"),
        thumbnail: asset("/project_vedio/kiz.png"),
        description: "A 3D sneaker shopping platform demo featuring immersive customization and a complete commerce experience.",
    },
    {
        id: 2,
        title: "Clarivo",
        videoSrc: asset("/project_vedio/Video Project 1.mp4"),
        thumbnail: asset("/project_vedio/Clarivo.png"),
        description: "An AI-powered text-to-SQL platform demo covering natural-language queries and clarification flows.",
    },
    {
        id: 3,
        title: "Muse",
        videoSrc: asset("/project_vedio/Video Project 2.mp4"),
        thumbnail: asset("/project_vedio/muse.png"),
        description: "An AI product advertisement studio demo for generating, refining, resizing, and downloading ad creatives.",
    },
    {
        id: 4,
        title: "Drift Academy (G-Sap)",
        youtubeId: "wVpnXJbTWoE",
        description: " Drift Academy, a Hoonigan-inspired web app built with React and Vite! This dynamic site showcases a drifting academy and accessories store, complete with slick GSAP animations and a responsive design that brings the car culture vibe to life.",
    },
    {
        id: 6,
        title: "MacBook Pro Website",
        youtubeId: "NwJEKzHBrZY",
        description: "Developed a fully responsive MacBook Pro website replica using React, Tailwind CSS, and GSAP. Implemented smooth scroll animations, interactive UI elements, and Apple-inspired minimal design for a polished and high-performance web experience",
    },
    {
        id: 7,
        title: "SkillMeter",
        youtubeId: "yr8go9OkBKg",
        description: "Built an AI-powered web app that analyzes resumes and provides instant, data-driven feedback. It compares resumes against job descriptions to highlight strengths, missing keywords, and skill gaps, helping users optimize their resumes for better job matches.",
    },
];

export {
    navLinks,
    navIcons,
    dockApps,
    techStack,
    socials,
    photosLinks,
    gallery,
    videos,
};

const WORK_LOCATION = {
    id: 1,
    type: "work",
    name: "Work",
    icon: asset("/icons/work.svg"),
    kind: "folder",
    children: [
        {
            id: 6,
            name: "CVAnalyzer",
            icon: asset("/images/folder.png"),
            kind: "folder",
            position: "top-10 left-40",
            windowPosition: "top-[20vh] left-8",
            children: [
                {
                    id: 1,
                    name: "CVAnalyzer.txt",
                    icon: asset("/images/txt.png"),
                    kind: "file",
                    fileType: "txt",
                    position: "top-10 left-1",
                    description: [
                        "AI Resume Analyzer is a smart tool that helps you perfect your resume with instant feedback.",
                        "Instead of guessing what recruiters want, you get AI-powered insights on keywords, formatting, and overall impact.",
                        "Think of it like having a career coach—pointing out strengths, fixing weaknesses, and boosting your chances of landing interviews.",
                        "It's built with Next.js and Tailwind, so it runs fast, looks professional, and works seamlessly on any device.",
                    ],
                },
                {
                    id: 2,
                    name: "cvanalyzer.com",
                    icon: asset("/images/youtube.png"),
                    kind: "file",
                    fileType: "url",
                    href: "https://youtu.be/yr8go9OkBKg",
                    position: "top-10 left-40",
                },
                {
                    id: 4,
                    name: "cvanalyzer.png",
                    icon: asset("/images/image.png"),
                    kind: "file",
                    fileType: "img",
                    position: "top-50 left-1",
                    imageUrl: asset("/images/project-2.png"),
                },
            ],
        },
        {
            id: 8,
            name: "Websites",
            icon: asset("/images/folder.png"),
            kind: "folder",
            position: "top-50 left-40",
            windowPosition: "top-[52vh] left-8",
            children: [
                {
                    id: 1,
                    name: "drift-academy.live",
                    icon: asset("/images/safari.png"),
                    kind: "file",
                    fileType: "url",
                    href: "https://heroic-tanuki-c4a092.netlify.app/",
                    position: "top-10 left-1",
                },
                {
                    id: 2,
                    name: "drift-academy-demo.com",
                    icon: asset("/images/youtube.png"),
                    kind: "file",
                    fileType: "url",
                    href: "https://youtu.be/wVpnXJbTWoE",
                    position: "top-10 left-40",
                },
                {
                    id: 3,
                    name: "macbook-pro.live",
                    icon: asset("/images/safari.png"),
                    kind: "file",
                    fileType: "url",
                    href: "https://mac-book-pro-clone.web.app/",
                    position: "top-10 left-80",
                },
                {
                    id: 4,
                    name: "macbook-pro-demo.com",
                    icon: asset("/images/youtube.png"),
                    kind: "file",
                    fileType: "url",
                    href: "https://youtu.be/NwJEKzHBrZY",
                    position: "top-50 left-1",
                },
                {
                    id: 5,
                    name: "Drift Academy.png",
                    icon: asset("/images/image.png"),
                    kind: "file",
                    fileType: "img",
                    position: "top-50 left-40",
                    imageUrl: asset("/images/project-4.png"),
                },
                {
                    id: 6,
                    name: "MacBook Pro.png",
                    icon: asset("/images/image.png"),
                    kind: "file",
                    fileType: "img",
                    position: "top-50 left-80",
                    imageUrl: asset("/images/project-5.png"),
                },
            ],
        },
    ],
};

const ABOUT_LOCATION = {
    id: 2,
    type: "about",
    name: "About me",
    icon: asset("/icons/info.svg"),
    kind: "folder",
    children: [
        {
            id: 4,
            name: "about-me.txt",
            icon: asset("/images/txt.png"),
            kind: "file",
            fileType: "txt",
            position: "top-10 left-40",
            subtitle: "Meet the Developer Behind the Code",
            description: [
                "Hey! I'm Divya 👋, a developer who enjoys building clean, fast, and interactive web and mobile experiences that actually work well.",
                "I specialize in Flutter, React, and JavaScript—and I love making interfaces feel smooth, responsive, and intuitive.",
                "I'm big on clean UI, solid UX, and writing code that doesn't require a debugging expedition to understand.",
                "Outside of dev work, you'll find me fine-tuning layouts late at night, experimenting with animations, or convincing myself that the next tech purchase is totally justified 😅",
            ],
        },
    ],
};

const RESUME_LOCATION = {
    id: 3,
    type: "resume",
    name: "Resume",
    icon: asset("/icons/file.svg"),
    kind: "folder",
    children: [
        {
            id: 1,
            name: "resume.pdf",
            icon: asset("/images/pdf.png"),
            kind: "file",
            fileType: "pdf",
            position: "top-10 left-1",
        },
    ],
};

const TRASH_LOCATION = {
    id: 4,
    type: "trash",
    name: "Trash",
    icon: asset("/icons/trash.svg"),
    kind: "folder",
    children: [
        {
            id: 1,
            name: "trash1.png",
            icon: asset("/images/image.png"),
            kind: "file",
            fileType: "img",
            position: "top-10 left-1",
            imageUrl: asset("/images/trash-1.png"),
        },
        {
            id: 2,
            name: "trash2.png",
            icon: asset("/images/image.png"),
            kind: "file",
            fileType: "img",
            position: "top-10 left-40",
            imageUrl: asset("/images/trash-2.png"),
        },
    ],
};

export const projectCategories = [
    { id: "category-full-stack", name: "Full Stack", type: "project-category", icon: asset("/images/folder.png"), position: "top-10 left-1", windowPosition: "top-[12vh] left-8" },
    { id: "category-ai-ml", name: "AI/ML", type: "project-category", icon: asset("/images/folder.png"), position: "top-10 left-32", windowPosition: "top-[12vh] left-32" },
    { id: "category-web", name: "Web", type: "project-category", icon: asset("/images/folder.png"), position: "top-10 left-[16rem]", windowPosition: "top-[12vh] left-[19rem]" },
    { id: "category-mobile", name: "Mobile", type: "project-category", icon: asset("/images/folder.png"), position: "top-10 left-[24rem]", windowPosition: "top-[32vh] left-8" },
    { id: "category-desktop", name: "Desktop", type: "project-category", icon: asset("/images/folder.png"), position: "top-10 left-[32rem]", windowPosition: "top-[32vh] left-32" },
];

export const locations = {
    work: WORK_LOCATION,
    about: ABOUT_LOCATION,
    resume: RESUME_LOCATION,
    trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
    finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    trash: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    gallery: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    video: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };