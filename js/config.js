const PORTFOLIO_DATA = {
    personal: {
        name: "Mina",
        email: "mina.urgancio@gmail.com",
        github: "https://github.com/Minion202",
        githubUsername: "Minion202",
        linkedin: "https://www.linkedin.com/in/mina-urgancio-351536243/",
        cv: "assets/documents/MinaUrgancioCV.pdf",

        location: "Switzerland",
        status: "Open to opportunities",
        focus: "Software Development",
        level: "Student Developer",

        heroSummary:
            "I build software, interactive websites, and creative digital experiences while continuously learning and improving my skills.",

        about:
            "I’m Mina, a student and software developer who enjoys creating interactive websites, desktop applications, and thoughtful user interfaces. I like learning new technologies, solving practical problems, and combining clean code with memorable design.",

        profileCardText:
            "Student. Software Developer. Creative Problem Solver.",

        availability:
            "Available for internships and selected software projects.",

        profileImage: "assets/images/profile.jpg",

        rotatingRoles: [
            "creative problem solver.",
            "curious learner.",
            "creative thinker.",
            "problem solver."
        ],

        heroTags: ["C#", "HTML", "CSS", "JavaScript", "SQL"]
    },

    experience: {
        level: 7,
        xp: 68,
        caption:
            "Learning through school, personal projects, practical assignments, and experimentation.",

        achievements: [
            "Built a database-backed desktop game",
            "Created responsive interfaces",
            "Worked with object-oriented programming",
            "Designed interactive user experiences"
        ]
    },

    skills: [
        {
            name: "C#",
            category: "Programming",
            level: 72,
            description:
                "Object-oriented programming, console applications, and desktop development."
        },
        {
            name: "HTML & CSS",
            category: "Web",
            level: 84,
            description:
                "Responsive layouts, accessibility, animations, and modern interface styling."
        },
        {
            name: "JavaScript",
            category: "Web",
            level: 40,
            description:
                "Interactive interfaces, DOM manipulation, events, and reusable components."
        },
        {
            name: "SQL",
            category: "Data",
            level: 59,
            description:
                "Relational databases, queries, joins, data modelling, and persistent storage."
        },
        {
            name: "UI Design",
            category: "Creative",
            level: 78,
            description:
                "Visual hierarchy, interface systems, usability, and game-inspired design."
        },
        {
            name: "Python",
            category: "Programming",
            level: 36,
            description:
                "Basic experience with Python, including variables, functions, loops, and simple programs."
        }
    ],

    projects: [
    {
        id: "pacman",
        title: "PacMan",
        description: "A Pac-Man game built with C# and Avalonia.",
        image: "assets/images/projects/pacman.png",
        technologies: ["C#", "Avalonia", ".NET 10"],
        category: "C#",
        github: "https://github.com/Minion202/PacMan",
        liveDemo: "",
        featured: true
    },
    {
        id: "lernperiode-8",
        title: "Dino Game",
        description: "A game project built with Godot and GDScript.",
        image: "assets/images/projects/lernperiode-8.png",
        technologies: ["GDScript", "Godot"],
        category: "Godot",
        github: "https://github.com/Minion202/LernPeriode-8",
        liveDemo: "",
        featured: true
    },
    {
        id: "lernperiode-4",
        title: "Memory Game",
        description: "A memory game built as a C# project.",
        image: "assets/images/projects/memory-game.png",
        technologies: ["C#"],
        category: "C#",
        github: "https://github.com/Minion202/LernPeriode-4",
        liveDemo: "",
        featured: true
    },
    {
        id: "lernperiode-7",
        title: "Producty Website with API",
        description: "A product website that works with an API.",
        image: "assets/images/projects/lernperiode-7.png",
        technologies: ["CSS", "Web", "API"],
        category: "Web",
        github: "https://github.com/Minion202/LernPeriode-7",
        liveDemo: "",
        featured: true
    },
    {
        id: "lernperiode-3",
        title: "Tic-Tac-Toe",
        description: "A Tic-Tac-Toe game built in C#.",
        image: "assets/images/projects/tic-tac-toe.png",
        technologies: ["C#"],
        category: "C#",
        github: "https://github.com/Minion202/LernPeriode-3",
        liveDemo: "",
        featured: false
    },
    {
        id: "lernperiode-9",
        title: "Database/API for Godot",
        description: "A Godot project focused on working with a database and API.",
        image: "assets/images/projects/lernperiode-9.png",
        technologies: ["GDScript", "Godot", "API"],
        category: "Godot",
        github: "https://github.com/Minion202/LernPeriode-9",
        liveDemo: "",
        featured: true
    },
    {
        id: "lernperiode-2",
        title: "Jump'n'Run",
        description: "A Jump'n'Run game project.",
        image: "assets/images/projects/jump-and-run.png",
        technologies: ["C#"],
        category: "C#",
        github: "https://github.com/Minion202/LernPeriode-2",
        liveDemo: "",
        featured: false
    },
    {
        id: "lernperiode-1",
        title: "Pong Game",
        description: "A Pong game created as an early programming project.",
        image: "assets/images/projects/pong.png",
        technologies: ["C#"],
        category: "C#",
        github: "https://github.com/Minion202/LernPeriode-1",
        liveDemo: "",
        featured: false
    },
    {
        id: "lernperiode-5",
        title: "SQL Database for Memory Game",
        description: "A SQL database project created for a memory game.",
        image: "assets/images/projects/memory-game.png",
        technologies: ["C#", "SQL"],
        category: "C#",
        github: "https://github.com/Minion202/LernPeriode-5",
        liveDemo: "",
        featured: false
    }
],

    bootMessages: [
        "INITIALISING MINA.OS...",
        "LOADING PROFILE DATA...",
        "CONNECTING PROJECT ARCHIVE...",
        "STARTING CREATIVE MODULES...",
        "SYSTEM ONLINE."
    ],

    terminal: {
        welcome:
            "Welcome to Mina's portfolio terminal. Type help to view available commands."
    }
};
