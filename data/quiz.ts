export type CareerPathKey =
  | "frontend"
  | "backend"
  | "data"
  | "cybersecurity"
  | "mobile"
  | "devops"
  | "game"
  | "ai";

export interface CareerPath {
  key: CareerPathKey;
  name: string;
  icon: string;
  description: string;
  whyItMatches: string;
  dayInLife: string;
  keySkills: string[];
  salaryRange: string;
  learningRoadmap: string[];
  firstProject: string;
  jobOutlook: string;
}

export interface QuizSection {
  id: "situational" | "psychological" | "behavioral";
  label: string;
  description: string;
  startIndex: number;
}

export type ScoreMap = Partial<Record<CareerPathKey, number>>;
export type InsightMap = Partial<Record<CareerPathKey, string>>;

export interface QuizOption {
  id: string;
  label: string;
  text: string;
  scores: ScoreMap;
  insights?: InsightMap;
}

export interface QuizQuestion {
  id: string;
  index: number;
  prompt: string;
  section: QuizSection["id"];
  options: QuizOption[];
}

export const QUIZ_SECTIONS: QuizSection[] = [
  {
    id: "situational",
    label: "Situational Questions",
    description:
      "See how you react when tech challenges pop up in everyday life.",
    startIndex: 0,
  },
  {
    id: "psychological",
    label: "Psychological Questions",
    description:
      "Understand what motivates you and what success looks like in your mind.",
    startIndex: 5,
  },
  {
    id: "behavioral",
    label: "Behavioral Questions",
    description:
      "Spot the patterns in what you read, watch, and learn when curiosity takes over.",
    startIndex: 10,
  },
];

export const CAREER_PATHS: CareerPath[] = [
  {
    key: "frontend",
    name: "Frontend Development",
    icon: "🎨",
    description:
      "You build what users see and interact with. Beautiful, intuitive interfaces are your playground.",
    whyItMatches:
      "You notice visuals before anything else and care deeply about how experiences feel in the browser.",
    dayInLife:
      "Your day starts with a mockup and ends with a polished experience. You perfect spacing, animations, and ensure every interaction feels intentional across devices.",
    keySkills: [
      "HTML, CSS, JavaScript",
      "React or Vue",
      "Responsive Design",
      "Tailwind CSS or similar",
      "Version control (Git)",
    ],
    salaryRange: "$60k - $140k+",
    learningRoadmap: [
      "Learn HTML & CSS basics (2-3 weeks)",
      "Master JavaScript fundamentals (1-2 months)",
      "Pick up React or Vue (1 month)",
      "Build 3-5 real projects for your portfolio",
      "Learn Tailwind CSS and responsive design patterns",
    ],
    firstProject:
      "Build a personal portfolio website with custom animations and responsive layouts. Deploy it on Vercel or Netlify.",
    jobOutlook:
      "High demand. Every company with a website needs frontend devs. Remote-friendly with lots of freelance opportunities.",
  },
  {
    key: "backend",
    name: "Backend Development",
    icon: "⚙️",
    description:
      "You architect the systems that power products. Databases, APIs, and business logic are where you shine.",
    whyItMatches:
      "Solving complex logic and making systems reliable lights you up more than polish or presentation.",
    dayInLife:
      "You map out data flows, build APIs, optimize queries, and make sure the servers stay healthy—even when traffic spikes.",
    keySkills: [
      "Python, Node.js, or Java",
      "SQL and databases",
      "REST APIs or GraphQL",
      "Authentication & security basics",
      "Server and cloud fundamentals",
    ],
    salaryRange: "$65k - $150k+",
    learningRoadmap: [
      "Learn Python or JavaScript fundamentals (1-2 months)",
      "Understand databases and SQL (2-3 weeks)",
      "Build REST APIs with Express or Flask (1 month)",
      "Implement authentication (JWT, OAuth basics)",
      "Ship 2-3 API projects backed by databases",
    ],
    firstProject:
      "Create a TODO API with user accounts and persistent storage. Deploy it to Render or Railway.",
    jobOutlook:
      "Extremely high demand. Backend powers everything from startups to enterprises. Great pay and stability.",
  },
  {
    key: "data",
    name: "Data Science & Analysis",
    icon: "📊",
    description:
      "You pull signal from noise. Data is your language, and insights are your output.",
    whyItMatches:
      "You instinctively look for patterns and love turning raw information into clear stories.",
    dayInLife:
      "You clean messy datasets, analyze trends, build models, and share findings with stakeholders in language they understand.",
    keySkills: [
      "Python (Pandas, NumPy)",
      "SQL & data extraction",
      "Data visualization",
      "Statistics fundamentals",
      "Excel/Google Sheets mastery",
    ],
    salaryRange: "$60k - $160k+",
    learningRoadmap: [
      "Master Excel and SQL (1-2 months)",
      "Learn Python for analysis (1-2 months)",
      "Study statistics essentials (ongoing)",
      "Practice with real datasets (Kaggle, public data)",
      "Build a data portfolio with 3-5 case studies",
    ],
    firstProject:
      "Analyze a public dataset (movies, sports, health) and present three standout insights with visuals and a short report.",
    jobOutlook:
      "Rapid growth across industries. Great path for career switchers with analytical strengths.",
  },
  {
    key: "cybersecurity",
    name: "Cybersecurity",
    icon: "🔐",
    description:
      "You protect systems and people. Spotting vulnerabilities and thinking like an attacker is your superpower.",
    whyItMatches:
      "You are alert to weaknesses, risks, and the importance of keeping data safe.",
    dayInLife:
      "You scan for vulnerabilities, run penetration tests, analyze logs, and design defenses before attackers strike.",
    keySkills: [
      "Networking fundamentals",
      "Linux command line",
      "Security tools (Wireshark, Metasploit)",
      "Ethical hacking techniques",
      "Security frameworks (OWASP, NIST)",
    ],
    salaryRange: "$70k - $180k+",
    learningRoadmap: [
      "Learn networking basics (TCP/IP, DNS, HTTP) - 1 month",
      "Master Linux command line - 2-3 weeks",
      "Study common vulnerabilities (OWASP Top 10) - 1 month",
      "Practice on HackTheBox or TryHackMe",
      "Earn CompTIA Security+ or similar certification",
    ],
    firstProject:
      "Set up a home lab with vulnerable virtual machines and document how you find and fix exploits.",
    jobOutlook:
      "Massive talent shortage. High job security and lots of specialization paths once you get started.",
  },
  {
    key: "mobile",
    name: "Mobile Development",
    icon: "📱",
    description:
      "You craft the experiences people keep in their pockets. Touch interactions, performance, and accessibility matter to you.",
    whyItMatches:
      "You think about how products feel on-the-go and love building for daily use cases.",
    dayInLife:
      "You design navigations that make sense under thumbs, integrate device features, and optimize for smooth animations.",
    keySkills: [
      "React Native or Flutter",
      "Swift (iOS) or Kotlin (Android)",
      "Mobile UI/UX principles",
      "API integration",
      "App store deployment",
    ],
    salaryRange: "$65k - $145k+",
    learningRoadmap: [
      "Learn JavaScript basics if using React Native (1 month)",
      "Choose React Native or Flutter (1-2 months)",
      "Ship 2-3 starter apps (weather, notes, habit tracker)",
      "Study app deployment pipelines",
      "Polish one flagship app for your portfolio",
    ],
    firstProject:
      "Build a weather app that hits a public API and shows forecasts with a clean interface. Deploy it to a device.",
    jobOutlook:
      "Strong demand. Mobile-first products need cross-platform builders. Great freelance and startup opportunities.",
  },
  {
    key: "devops",
    name: "DevOps & Cloud Engineering",
    icon: "☁️",
    description:
      "You make sure code ships reliably. Automation, infrastructure, and scalability are your focus.",
    whyItMatches:
      "You enjoy solving operational puzzles, building systems, and keeping everything online.",
    dayInLife:
      "You craft CI/CD pipelines, design cloud architectures, automate repetitive tasks, and watch dashboards like a hawk.",
    keySkills: [
      "Linux administration",
      "Docker & Kubernetes",
      "Cloud platforms (AWS, Azure, GCP)",
      "CI/CD tooling",
      "Infrastructure as Code (Terraform)",
    ],
    salaryRange: "$75k - $160k+",
    learningRoadmap: [
      "Master Linux essentials (1 month)",
      "Learn Docker and container basics (2-3 weeks)",
      "Pick a cloud vendor (start with AWS) (1-2 months)",
      "Understand CI/CD pipelines (GitHub Actions, Jenkins)",
      "Automate deployments with Terraform or similar",
    ],
    firstProject:
      "Dockerize a simple app and deploy it automatically with GitHub Actions to a cloud host.",
    jobOutlook:
      "Very high demand. Every team adopting cloud-native tooling needs DevOps expertise. Certifications boost credibility.",
  },
  {
    key: "game",
    name: "Game Development",
    icon: "🎮",
    description:
      "You build interactive experiences that people love. Art, code, and storytelling meet in your work.",
    whyItMatches:
      "You gravitate to playful challenges and think in terms of mechanics, feedback, and immersion.",
    dayInLife:
      "You prototype mechanics, tune physics, collaborate with artists, and playtest to keep the fun dialed up.",
    keySkills: [
      "Unity (C#) or Unreal (C++)",
      "Game design fundamentals",
      "2D/3D graphics basics",
      "Math for physics and movement",
      "Performance optimization",
    ],
    salaryRange: "$55k - $130k+",
    learningRoadmap: [
      "Choose Unity or Unreal and learn the language (1-2 months)",
      "Follow guided tutorials to build core mechanics",
      "Complete 3-5 small games to flex different genres",
      "Polish one hero project for your portfolio",
      "Understand publishing workflows (itch.io, Steam)",
    ],
    firstProject:
      "Create a 2D platformer with collectibles, enemies, and polished moment-to-moment gameplay.",
    jobOutlook:
      "Competitive but expanding fast through mobile, indie studios, and VR/AR. Strong portfolios stand out.",
  },
  {
    key: "ai",
    name: "AI & Machine Learning",
    icon: "🤖",
    description:
      "You teach computers to learn and adapt. Models, inference, and experimentation drive your curiosity.",
    whyItMatches:
      "You crave solving problems with intelligent systems and thinking in probabilities.",
    dayInLife:
      "You wrangle datasets, train models, tune parameters, and deploy intelligent features that feel magical to users.",
    keySkills: [
      "Python (TensorFlow, PyTorch, scikit-learn)",
      "Statistics & linear algebra",
      "Data preprocessing",
      "Model training and evaluation",
      "Deep learning concepts",
    ],
    salaryRange: "$80k - $200k+",
    learningRoadmap: [
      "Build strong Python and math foundations (2-3 months)",
      "Learn ML with scikit-learn (1-2 months)",
      "Study deep learning (CNNs, RNNs, transformers)",
      "Practice on Kaggle or open datasets",
      "Ship 2-3 ML projects end-to-end",
    ],
    firstProject:
      "Train an image classifier with transfer learning and deploy it as a lightweight web app.",
    jobOutlook:
      "Exploding demand. Cutting-edge field with high salaries and constant innovation.",
  },
];

export const CAREER_PATH_MAP = CAREER_PATHS.reduce<Record<CareerPathKey, CareerPath>>(
  (acc, path) => {
    acc[path.key] = path;
    return acc;
  },
  {} as Record<CareerPathKey, CareerPath>
);

const makeOption = (
  questionId: number,
  label: string,
  text: string,
  scores: ScoreMap,
  insights?: InsightMap
): QuizOption => ({
  id: `q${questionId}-${label.toLowerCase()}`,
  label,
  text,
  scores,
  insights,
});

export const QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    index: 0,
    prompt: "Your TV remote stops working. What's your first move?",
    section: "situational",
    options: [
      makeOption(
        1,
        "A",
        "Check if it looks damaged or if batteries are in correctly",
        { frontend: 2, mobile: 1 },
        {
          frontend:
            "In Question 1 you immediately inspected the remote's appearance, showing an instinct for visual details.",
          mobile:
            "You looked at the hardware first in Question 1, just like a mobile dev debugging device quirks.",
        }
      ),
      makeOption(
        1,
        "B",
        "Take it apart to see what's wrong inside",
        { backend: 3, game: 1 },
        {
          backend:
            "Question 1 had you dive inside the hardware, mirroring how backend devs dig beneath the surface.",
          game:
            "Your Q1 instinct to tinker internally matches how game devs poke at engines and mechanics.",
        }
      ),
      makeOption(
        1,
        "C",
        "Check online if others have this problem and what they did",
        { data: 2, cybersecurity: 1 },
        {
          data:
            "In Question 1 you looked for patterns online, echoing how data pros research trends before acting.",
          cybersecurity:
            "You searched community reports in Question 1, just like security researchers monitor threat intel.",
        }
      ),
      makeOption(
        1,
        "D",
        "See if someone hacked it or if there's a security issue",
        { cybersecurity: 3 },
        {
          cybersecurity:
            "Question 1 showed your mind jumping straight to security threats—the cybersecurity mindset.",
        }
      ),
      makeOption(
        1,
        "E",
        "Just use the TV's manual buttons - problem solved",
        { devops: 2, mobile: 1 },
        {
          devops:
            "In Question 1 you shipped a workaround fast, exactly how DevOps engineers keep services running.",
          mobile:
            "Your Q1 choice to adapt to the hardware hints at mobile dev pragmatism.",
        }
      ),
    ],
  },
  {
    id: "q2",
    index: 1,
    prompt: "You're assigned a group project. What role do you naturally take?",
    section: "situational",
    options: [
      makeOption(
        2,
        "A",
        "Making the presentation look good - slides, design, formatting",
        { frontend: 3, mobile: 1 },
        {
          frontend:
            "Question 2 had you polishing the visuals, a core frontend instinct.",
          mobile:
            "You stepped into presentation design in Question 2, showing empathy for user-facing storytelling.",
        }
      ),
      makeOption(
        2,
        "B",
        "Doing the research and figuring out the hard parts",
        { backend: 2, ai: 1, data: 1 },
        {
          backend:
            "In Question 2 you chose the hardest logic, a classic backend trait.",
          ai: "You chased the complex problems in Question 2, just like AI engineers chase tough challenges.",
          data:
            "You grabbed the deep research role in Question 2, aligning with data-driven curiosity.",
        }
      ),
      makeOption(
        2,
        "C",
        "Analyzing the data and finding patterns/insights",
        { data: 3, ai: 1 },
        {
          data:
            "Question 2 showed you running straight to the data, the heart of analytics work.",
          ai: "You looked for patterns in Question 2, priming you for machine learning thinking.",
        }
      ),
      makeOption(
        2,
        "D",
        "Making sure our work is secure and nothing leaks early",
        { cybersecurity: 3, devops: 1 },
        {
          cybersecurity:
            "In Question 2 you guarded the project, exactly how security pros protect systems.",
          devops:
            "You naturally owned safeguards in Question 2, similar to DevOps protecting releases.",
        }
      ),
      makeOption(
        2,
        "E",
        "Building demos or prototypes to show our ideas",
        { frontend: 1, mobile: 2, game: 1 },
        {
          mobile:
            "You jumped into prototyping in Question 2, the lifeblood of mobile development.",
          frontend:
            "You brought ideas to life quickly in Question 2, a trait frontend devs use daily.",
          game:
            "Your Question 2 answer had you crafting demos, just like game devs prototype experiences.",
        }
      ),
      makeOption(
        2,
        "F",
        "Setting up systems so everyone can collaborate smoothly",
        { devops: 3, backend: 1 },
        {
          devops:
            "Question 2 had you orchestrating collaboration systems—a direct DevOps parallel.",
          backend:
            "You supported the infrastructure in Question 2, a critical backend mindset.",
        }
      ),
    ],
  },
  {
    id: "q3",
    index: 2,
    prompt:
      "You're assembling a heist team (hypothetically!). What role sounds most fun?",
    section: "situational",
    options: [
      makeOption(
        3,
        "A",
        "The one who creates perfect disguises and fake IDs",
        { frontend: 2, game: 1 },
        {
          frontend:
            "In Question 3 you gravitated to visual perfection—classic frontend flair.",
          game:
            "You imagined crafting immersive disguises in Question 3, like game designers build characters.",
        }
      ),
      makeOption(
        3,
        "B",
        "The mastermind planning every detail of the operation",
        { backend: 2, devops: 1, ai: 1 },
        {
          backend:
            "You wanted to orchestrate the plan in Question 3—backend thinking in action.",
          devops:
            "Question 3 showed you coordinating complex moving parts, just like DevOps pros do.",
          ai: "You mapped out every scenario in Question 3, mirroring how AI engineers think in models.",
        }
      ),
      makeOption(
        3,
        "C",
        "The one analyzing security patterns and guard schedules",
        { data: 2, cybersecurity: 2 },
        {
          data:
            "You tracked patterns in Question 3, the data analyst's bread and butter.",
          cybersecurity:
            "You monitored security schedules in Question 3, a core cybersecurity move.",
        }
      ),
      makeOption(
        3,
        "D",
        "The hacker breaking into security systems",
        { cybersecurity: 3, backend: 1 },
        {
          cybersecurity:
            "Question 3 put you in the hacker's chair, directly aligning with cybersecurity.",
          backend:
            "You were ready to defeat systems in Question 3, echoing backend depth.",
        }
      ),
      makeOption(
        3,
        "E",
        "The getaway driver with perfect timing",
        { mobile: 2, devops: 1 },
        {
          mobile:
            "Your timing instincts in Question 3 match the responsiveness mobile devs chase.",
          devops:
            "You focused on execution under pressure in Question 3, just like DevOps during deploys.",
        }
      ),
      makeOption(
        3,
        "F",
        "The one who built all the custom gadgets",
        { game: 2, backend: 1, ai: 1 },
        {
          game:
            "In Question 3 you chose to craft gadgets, mirroring game dev inventiveness.",
          backend:
            "You engineered the tools in Question 3, a backend-style contribution.",
          ai: "Question 3 had you innovating smart gadgets, in line with AI creativity.",
        }
      ),
    ],
  },
  {
    id: "q4",
    index: 3,
    prompt: "You're solving a mystery. What's your approach?",
    section: "situational",
    options: [
      makeOption(
        4,
        "A",
        "Look for visual clues - things that seem out of place",
        { frontend: 2, mobile: 1 },
        {
          frontend:
            "Question 4 showed you scanning for visual details, core to frontend craftsmanship.",
          mobile:
            "You hunted for visual anomalies in Question 4, the same eye mobile devs use for UI glitches.",
        }
      ),
      makeOption(
        4,
        "B",
        "Figure out the logic - who had motive, means, opportunity",
        { backend: 3, devops: 1 },
        {
          backend:
            "In Question 4 you traced cause-and-effect logically—backend engineering at work.",
          devops:
            "You built a logical model in Question 4, just like DevOps traces incident chains.",
        }
      ),
      makeOption(
        4,
        "C",
        "Analyze all the evidence and find statistical patterns",
        { data: 3, ai: 1 },
        {
          data:
            "You hunted for statistical patterns in Question 4, the core of data analysis.",
          ai: "Question 4 pushed you to read signals from data—perfect for ML thinking.",
        }
      ),
      makeOption(
        4,
        "D",
        "Check if there's hidden information or cover-ups",
        { cybersecurity: 3, data: 1 },
        {
          cybersecurity:
            "Question 4 had you probing for hidden threats—a cybersecurity instinct.",
          data:
            "You searched for hidden signals in Question 4, similar to a data sleuth's approach.",
        }
      ),
      makeOption(
        4,
        "E",
        "Recreate the crime scene virtually or physically",
        { game: 2, frontend: 1, ai: 1 },
        {
          game:
            "You rebuilt the scene in Question 4, mirroring how game devs simulate worlds.",
          frontend:
            "You prototyped the environment in Question 4 like a frontend engineer crafting UI states.",
          ai: "Question 4 had you modeling reality, a step toward machine learning simulations.",
        }
      ),
      makeOption(
        4,
        "F",
        "Interview everyone and cross-reference their stories",
        { mobile: 1, devops: 2, backend: 1 },
        {
          devops:
            "Question 4 showed you correlating multiple signals, just like DevOps digs into logs.",
          backend:
            "You reconciled different accounts in Question 4, paralleling backend data integrity work.",
          mobile:
            "You connected human narratives in Question 4, a skill mobile devs use to refine UX.",
        }
      ),
    ],
  },
  {
    id: "q5",
    index: 4,
    prompt: "Zombie apocalypse hits. What's your survival strategy?",
    section: "situational",
    options: [
      makeOption(
        5,
        "A",
        "Find or create a visibly secure location with good sightlines",
        { frontend: 2, cybersecurity: 1, devops: 1 },
        {
          frontend:
            "In Question 5 you designed a space with visual control—frontend instincts in survival mode.",
          cybersecurity:
            "You prioritized defensive visibility in Question 5, echoing security monitoring.",
          devops:
            "Question 5 had you thinking in perimeter defenses, similar to resilient infrastructure.",
        }
      ),
      makeOption(
        5,
        "B",
        "Build complex traps and defense mechanisms",
        { backend: 2, cybersecurity: 2 },
        {
          backend:
            "You engineered intricate defenses in Question 5, a backend mindset for resilience.",
          cybersecurity:
            "You designed protective traps in Question 5, just like hardening systems.",
        }
      ),
      makeOption(
        5,
        "C",
        "Track zombie movement patterns to predict safe zones",
        { data: 2, ai: 2 },
        {
          data:
            "Question 5 had you modeling movement patterns—pure data analytics energy.",
          ai: "You predicted future states in Question 5, mirroring how ML forecasts.",
        }
      ),
      makeOption(
        5,
        "D",
        "Secure communications and watch for human threats",
        { cybersecurity: 3, devops: 1 },
        {
          cybersecurity:
            "You focused on securing comms in Question 5, a hallmark of cybersecurity pros.",
          devops:
            "You monitored operational signals in Question 5, much like DevOps observability.",
        }
      ),
      makeOption(
        5,
        "E",
        "Create a mobile base - stay agile and move constantly",
        { mobile: 2, devops: 2 },
        {
          mobile:
            "Question 5 showed you prioritizing mobility and agility, the mobile dev perspective.",
          devops:
            "You kept the system agile in Question 5, exactly how DevOps maintains flexibility.",
        }
      ),
      makeOption(
        5,
        "F",
        "Set up sustainable systems - water, power, food production",
        { devops: 3, backend: 1, ai: 1 },
        {
          devops:
            "You built long-term systems in Question 5, the DevOps approach to reliability.",
          backend:
            "Sustainable infrastructure in Question 5 mirrors backend architecture planning.",
          ai: "You thought in systems and automation in Question 5, aligning with AI engineering.",
        }
      ),
    ],
  },
  {
    id: "q6",
    index: 5,
    prompt: "What gives you the biggest sense of accomplishment?",
    section: "psychological",
    options: [
      makeOption(
        6,
        "A",
        "Creating something people say looks amazing",
        { frontend: 3, game: 1 },
        {
          frontend:
            "Question 6 showed that visual praise fuels you—frontend is built on that motivation.",
          game:
            "You love delighting people visually in Question 6, similar to game design feedback.",
        }
      ),
      makeOption(
        6,
        "B",
        "Solving a problem everyone else gave up on",
        { backend: 2, cybersecurity: 1, ai: 1 },
        {
          backend:
            "In Question 6 you chase unsolved puzzles, the core of backend problem-solving.",
          cybersecurity:
            "You crave tackling hard problems first in Question 6, just like security researchers.",
          ai: "You thrive on tough challenges in Question 6, which defines ML experimentation.",
        }
      ),
      makeOption(
        6,
        "C",
        "Discovering an insight nobody else noticed",
        { data: 3, ai: 1 },
        {
          data:
            "Question 6 highlighted your passion for hidden insights, the essence of data careers.",
          ai: "You love uncovering unseen patterns in Question 6, fueling AI curiosity.",
        }
      ),
      makeOption(
        6,
        "D",
        "Finding a security flaw before bad guys do",
        { cybersecurity: 3, devops: 1 },
        {
          cybersecurity:
            "Question 6 proved you live for spotting vulnerabilities—the cybersecurity calling.",
          devops:
            "You celebrate preemptive fixes in Question 6, vital to DevOps resilience.",
        }
      ),
      makeOption(
        6,
        "E",
        "Building something people use every day on their phones",
        { mobile: 3, frontend: 1 },
        {
          mobile:
            "In Question 6 you set your sights on daily-use apps, the heart of mobile development.",
          frontend:
            "You want users interacting constantly in Question 6, aligning with frontend impact.",
        }
      ),
      makeOption(
        6,
        "F",
        "Creating something that runs smoothly without supervision",
        { devops: 3, backend: 1 },
        {
          devops:
            "Question 6 showed you value hands-off reliability—pure DevOps energy.",
          backend:
            "You want systems to stay solid in Question 6, a backend priority.",
        }
      ),
      makeOption(
        6,
        "G",
        "Building an experience that's genuinely fun or immersive",
        { game: 3, frontend: 1 },
        {
          game:
            "Question 6 had you focus on fun and immersion, the core of game dev.",
          frontend:
            "You care about emotional impact in Question 6, aligning with frontend storytelling.",
        }
      ),
      makeOption(
        6,
        "H",
        "Teaching a computer to do something 'intelligent'",
        { ai: 3, data: 1 },
        {
          ai: "In Question 6 you wanted to teach machines, a direct line to AI engineering.",
          data:
            "You saw intelligence as the goal in Question 6, building on strong data instincts.",
        }
      ),
    ],
  },
  {
    id: "q7",
    index: 6,
    prompt: "Which situation would bother you MOST?",
    section: "psychological",
    options: [
      makeOption(
        7,
        "A",
        "Something works perfectly but looks terrible",
        { frontend: 3 },
        {
          frontend:
            "Question 7 showed you can't ignore ugly design, exactly how frontend developers feel.",
        }
      ),
      makeOption(
        7,
        "B",
        "Something looks perfect but doesn't actually work",
        { backend: 3, devops: 1 },
        {
          backend:
            "In Question 7 broken logic bothered you most, the backend mindset.",
          devops:
            "You despise pretty-but-broken systems in Question 7, a DevOps reflex.",
        }
      ),
      makeOption(
        7,
        "C",
        "Having tons of data but no clear insights from it",
        { data: 3, ai: 1 },
        {
          data:
            "Question 7 proved you need clarity in the data, the analyst's draw.",
          ai: "You couldn't stand aimless data in Question 7, a catalyst for ML work.",
        }
      ),
      makeOption(
        7,
        "D",
        "Knowing there's a vulnerability but nobody takes it seriously",
        { cybersecurity: 3, devops: 1 },
        {
          cybersecurity:
            "Question 7 showed security apathy frustrates you—cybersecurity is your lane.",
          devops:
            "You need risks addressed quickly like in Question 7, matching DevOps priorities.",
        }
      ),
      makeOption(
        7,
        "E",
        "An app that works on one device but not another",
        { mobile: 3, frontend: 1 },
        {
          mobile:
            "Question 7 revealed you crave device consistency—mobile dev territory.",
          frontend:
            "Cross-device issues in Question 7 irk you, a frontend concern too.",
        }
      ),
      makeOption(
        7,
        "F",
        "Something that works but breaks randomly in production",
        { devops: 3, backend: 1 },
        {
          devops:
            "Question 7 had you fuming about production instability—the DevOps mission.",
          backend:
            "You can't tolerate unpredictable systems in Question 7, a backend trait.",
        }
      ),
      makeOption(
        7,
        "G",
        "A game with great graphics but boring gameplay",
        { game: 3, frontend: 1 },
        {
          game:
            "In Question 7 you fought for engaging mechanics, the heartbeat of game dev.",
          frontend:
            "You value holistic experience in Question 7, tying to frontend empathy.",
        }
      ),
      makeOption(
        7,
        "H",
        "A model that's accurate in testing but fails in real life",
        { ai: 3, data: 1 },
        {
          ai: "Question 7 showed your obsession with real-world performance—ML engineers relate.",
          data:
            "You need models to generalize in Question 7, a data scientist's vigilance.",
        }
      ),
    ],
  },
  {
    id: "q8",
    index: 7,
    prompt: "When you look at a crowded room, what do you notice?",
    section: "psychological",
    options: [
      makeOption(
        8,
        "A",
        "The aesthetics - colors, lighting, how it's decorated",
        { frontend: 3, game: 1 },
        {
          frontend:
            "Question 8 showed you scan for visuals first, a frontend hallmark.",
          game:
            "You read atmosphere instantly in Question 8, like game designers build ambiance.",
        }
      ),
      makeOption(
        8,
        "B",
        "How the space is organized and how people flow through it",
        { backend: 2, devops: 1, mobile: 1 },
        {
          backend:
            "In Question 8 you saw systems and flow, mirroring backend architecture thinking.",
          devops:
            "You observed operational flow in Question 8, a DevOps instinct.",
          mobile:
            "You focus on navigation and flow in Question 8, akin to mobile UX planning.",
        }
      ),
      makeOption(
        8,
        "C",
        "Patterns in how people group together and interact",
        { data: 2, ai: 2 },
        {
          data:
            "Question 8 had you analyzing clusters, pure data intuition.",
          ai: "You spotted social patterns in Question 8, the kind AI models capture.",
        }
      ),
      makeOption(
        8,
        "D",
        "Potential exits, security cameras, who seems suspicious",
        { cybersecurity: 3, devops: 1 },
        {
          cybersecurity:
            "You monitored risks in Question 8, just like cybersecurity analysts.",
          devops:
            "Operational situational awareness in Question 8 aligns with DevOps on-call readiness.",
        }
      ),
      makeOption(
        8,
        "E",
        "How people are using their phones and devices",
        { mobile: 3, frontend: 1 },
        {
          mobile:
            "In Question 8 you noticed device behavior first, the mobile dev lens.",
          frontend:
            "You paid attention to interaction patterns in Question 8, vital to frontend UX.",
        }
      ),
      makeOption(
        8,
        "F",
        "What systems are keeping the event running (AC, sound, etc.)",
        { devops: 3, backend: 1 },
        {
          devops:
            "Question 8 revealed you scan for supporting systems—classic DevOps perspective.",
          backend:
            "You observed the invisible infrastructure in Question 8, the backend domain.",
        }
      ),
      makeOption(
        8,
        "G",
        "The energy and mood - if people are having fun",
        { game: 3, frontend: 1 },
        {
          game:
            "Question 8 showed your focus on player experience, perfect for game dev.",
          frontend:
            "You tuned into emotional responses in Question 8, supporting frontend empathy.",
        }
      ),
      makeOption(
        8,
        "H",
        "Individual behaviors and what they might indicate",
        { ai: 2, data: 2 },
        {
          ai: "In Question 8 you tracked individual signals, much like AI models do.",
          data:
            "You analyzed micro-behaviors in Question 8, essential to data storytelling.",
        }
      ),
    ],
  },
  {
    id: "q9",
    index: 8,
    prompt:
      "A complex problem lands on your desk. Your first instinct is to...",
    section: "psychological",
    options: [
      makeOption(
        9,
        "A",
        "Sketch it out visually to understand it",
        { frontend: 3, game: 1 },
        {
          frontend:
            "In Question 9 you reached for visuals first, exactly how frontend devs clarify ideas.",
          game:
            "You mapped the problem visually in Question 9, like game designers storyboard mechanics.",
        }
      ),
      makeOption(
        9,
        "B",
        "Break it down into smaller logical pieces",
        { backend: 3, devops: 1 },
        {
          backend:
            "Question 9 saw you decomposing the problem, the backend approach to complexity.",
          devops:
            "You parsed things into systems in Question 9, aligning with DevOps engineering.",
        }
      ),
      makeOption(
        9,
        "C",
        "Gather all available data about similar problems",
        { data: 2, ai: 2 },
        {
          data:
            "You wanted evidence before action in Question 9, pure data science thinking.",
          ai: "Your Question 9 instinct to collect data mirrors how ML engineers build datasets.",
        }
      ),
      makeOption(
        9,
        "D",
        "Think about what could go wrong or be exploited",
        { cybersecurity: 3, devops: 1 },
        {
          cybersecurity:
            "Question 9 had you anticipating threats, a cybersecurity reflex.",
          devops:
            "You mapped failure modes in Question 9, just like DevOps reliability planning.",
        }
      ),
      makeOption(
        9,
        "E",
        "Build a quick prototype to test ideas",
        { mobile: 2, frontend: 1, game: 1 },
        {
          mobile:
            "You built something tangible fast in Question 9, a mobile developer's instinct.",
          frontend:
            "Rapid prototyping in Question 9 reflects frontend iteration habits.",
          game:
            "You test ideas through interaction in Question 9, like game prototyping.",
        }
      ),
      makeOption(
        9,
        "F",
        "Check if there's an existing tool or automation for it",
        { devops: 2, backend: 1, ai: 1 },
        {
          devops:
            "Question 9 had you reach for automation first, the DevOps mentality.",
          backend:
            "You looked for reusable tools in Question 9, echoing backend efficiencies.",
          ai: "You sought automation helpers in Question 9, aligning with AI solution patterns.",
        }
      ),
      makeOption(
        9,
        "G",
        "Turn it into a challenge or game to make it fun",
        { game: 3, frontend: 1 },
        {
          game:
            "You gamified the problem in Question 9, perfect for game development creativity.",
          frontend:
            "You wanted engaging interaction in Question 9, supporting frontend storytelling.",
        }
      ),
      makeOption(
        9,
        "H",
        "Look for patterns that might predict the solution",
        { ai: 2, data: 2 },
        {
          ai: "You leaned on pattern recognition in Question 9, a key ML instinct.",
          data:
            "Your Question 9 approach mirrored how data analysts search for correlations.",
        }
      ),
    ],
  },
  {
    id: "q10",
    index: 9,
    prompt:
      "If you could have one professional superpower, what would it be?",
    section: "psychological",
    options: [
      makeOption(
        10,
        "A",
        "Make anything look beautiful instantly",
        { frontend: 3, game: 1 },
        {
          frontend:
            "Question 10 showed aesthetics top your wish list—frontend is your arena.",
          game:
            "You crave instant polish in Question 10, a boon in game design too.",
        }
      ),
      makeOption(
        10,
        "B",
        "Debug any system in seconds",
        { backend: 2, devops: 2, cybersecurity: 1 },
        {
          backend:
            "You wished for instant debugging in Question 10, a backend dream.",
          devops:
            "Question 10 had you obsessing over rapid fixes, aligning with DevOps priorities.",
          cybersecurity:
            "Instantly finding flaws in Question 10 mirrors security triage.",
        }
      ),
      makeOption(
        10,
        "C",
        "See patterns in data that others miss",
        { data: 3, ai: 1 },
        {
          data:
            "In Question 10 you wanted superhuman pattern vision—the data scientist's fantasy.",
          ai: "You crave deeper pattern detection in Question 10, an ML essential.",
        }
      ),
      makeOption(
        10,
        "D",
        "Detect any security vulnerability by looking at it",
        { cybersecurity: 3, devops: 1 },
        {
          cybersecurity:
            "Question 10 confirmed your focus on security instincts.",
          devops:
            "You value immediate risk detection in Question 10, supporting DevOps roles.",
        }
      ),
      makeOption(
        10,
        "E",
        "Build apps that work perfectly on any device",
        { mobile: 3, frontend: 1 },
        {
          mobile:
            "Question 10 had you dreaming of flawless cross-device experiences—mobile dev territory.",
          frontend:
            "You wanted universal UI perfection in Question 10, a frontend mission too.",
        }
      ),
      makeOption(
        10,
        "F",
        "Make any system scale infinitely without breaking",
        { devops: 3, backend: 1 },
        {
          devops:
            "In Question 10 you chased infinite scale, the DevOps north star.",
          backend:
            "You want unbreakable systems in Question 10, a backend ambition.",
        }
      ),
      makeOption(
        10,
        "G",
        "Create immersive worlds people never want to leave",
        { game: 3, frontend: 1 },
        {
          game:
            "Question 10 turned you toward immersive worlds, classic game dev aspirations.",
          frontend:
            "You promised emotional immersion in Question 10, connecting to frontend storytelling.",
        }
      ),
      makeOption(
        10,
        "H",
        "Predict future outcomes with high accuracy",
        { ai: 3, data: 1 },
        {
          ai: "You craved predictive power in Question 10, the core of ML.",
          data:
            "Question 10 showed you want forecasts rooted in data, a data science goal.",
        }
      ),
    ],
  },
  {
    id: "q11",
    index: 10,
    prompt: "What type of news/content do you naturally gravitate toward?",
    section: "behavioral",
    options: [
      makeOption(
        11,
        "A",
        "Design showcases, visual portfolios, aesthetic content",
        { frontend: 3, game: 1 },
        {
          frontend:
            "Your media diet in Question 11 is full of aesthetics—frontend vibes.",
          game:
            "You absorb visual inspiration in Question 11, which game devs rely on too.",
        }
      ),
      makeOption(
        11,
        "B",
        "\"How things work\" engineering explainers",
        { backend: 2, devops: 1, ai: 1 },
        {
          backend:
            "Question 11 had you devouring engineering breakdowns, a backend passion.",
          devops:
            "You love systems explainers in Question 11, like DevOps pros do.",
          ai: "You track deep technical dives in Question 11, fueling AI curiosity.",
        }
      ),
      makeOption(
        11,
        "C",
        "Data visualizations, studies, research findings",
        { data: 3, ai: 1 },
        {
          data:
            "Question 11 shows you feast on data visuals, a perfect match for analytics.",
          ai: "You follow research studies in Question 11, exactly what ML explorers do.",
        }
      ),
      makeOption(
        11,
        "D",
        "Hacking stories, data breaches, security news",
        { cybersecurity: 3, devops: 1 },
        {
          cybersecurity:
            "Question 11 put security content front and center for you—cybersecurity calling.",
          devops:
            "You keep tabs on breaches in Question 11, similar to DevOps vigilance.",
        }
      ),
      makeOption(
        11,
        "E",
        "App reviews, mobile tech, gadget releases",
        { mobile: 3, frontend: 1 },
        {
          mobile:
            "In Question 11 you track the mobile world closely, aligning with mobile dev interests.",
          frontend:
            "You follow product UX trends in Question 11, supporting frontend passion.",
        }
      ),
      makeOption(
        11,
        "F",
        "Infrastructure outages, \"what caused the crash\" stories",
        { devops: 3, backend: 1 },
        {
          devops:
            "Question 11 had you studying outages, a DevOps signature move.",
          backend:
            "You dissect infrastructure incidents in Question 11, like backend engineers do.",
        }
      ),
      makeOption(
        11,
        "G",
        "Game releases, interactive experiences, entertainment tech",
        { game: 3, frontend: 1 },
        {
          game:
            "You live in the game ecosystem per Question 11—a strong match for game dev.",
          frontend:
            "Interactive experiences excite you in Question 11, fueling frontend creativity.",
        }
      ),
      makeOption(
        11,
        "H",
        "AI breakthroughs, automation, future predictions",
        { ai: 3, data: 1 },
        {
          ai: "Question 11 showed you chase AI news daily—your future is in ML.",
          data:
            "You keep an eye on automation trends in Question 11, supporting data-centric growth.",
        }
      ),
    ],
  },
  {
    id: "q12",
    index: 11,
    prompt:
      "It's 2 AM and you're still watching YouTube. What are you watching?",
    section: "behavioral",
    options: [
      makeOption(
        12,
        "A",
        "Design tutorials, UI/UX showcases, art timelapses",
        { frontend: 3, game: 1 },
        {
          frontend:
            "Your late-night binges in Question 12 are design-driven—frontend DNA.",
          game:
            "You soak in visual storytelling in Question 12, similar to game dev inspiration.",
        }
      ),
      makeOption(
        12,
        "B",
        "Engineering channels, \"building X from scratch\" videos",
        { backend: 2, devops: 1, ai: 1 },
        {
          backend:
            "Question 12 had you devouring build-from-scratch content, a backend hallmark.",
          devops:
            "You watch systems being built in Question 12, echoing DevOps curiosity.",
          ai: "You dive into engineering deep-dives in Question 12, fueling AI exploration.",
        }
      ),
      makeOption(
        12,
        "C",
        "Data analysis, interesting statistics, visualization videos",
        { data: 3, ai: 1 },
        {
          data:
            "Question 12 shows you love stats content, aligning with data science.",
          ai: "You watch analytical breakdowns in Question 12, supporting ML curiosity.",
        }
      ),
      makeOption(
        12,
        "D",
        "Hacking documentaries, security conferences, CTF walkthroughs",
        { cybersecurity: 3, devops: 1 },
        {
          cybersecurity:
            "Question 12 proved you binge hacking content—cybersecurity is calling.",
          devops:
            "You study defenses in Question 12, complementing DevOps resilience.",
        }
      ),
      makeOption(
        12,
        "E",
        "App development, startup stories, tech entrepreneurship",
        { mobile: 2, frontend: 1, backend: 1 },
        {
          mobile:
            "In Question 12 you follow app builders, the mobile dev crowd.",
          frontend:
            "You watch product builders in Question 12, inspiring frontend work.",
          backend:
            "Startup build stories in Question 12 also feed backend ambition.",
        }
      ),
      makeOption(
        12,
        "F",
        "Server room tours, datacenter videos, infrastructure docs",
        { devops: 3, backend: 1 },
        {
          devops:
            "Question 12 saw you geeking out over infrastructure—the DevOps home turf.",
          backend:
            "You love seeing the backbone of systems in Question 12, matching backend interest.",
        }
      ),
      makeOption(
        12,
        "G",
        "Game development, behind-the-scenes, speedrun analyses",
        { game: 3, frontend: 1 },
        {
          game:
            "Question 12 highlighted your focus on game craft—game dev all the way.",
          frontend:
            "You study interactive experiences in Question 12, which aids frontend empathy.",
        }
      ),
      makeOption(
        12,
        "H",
        "AI experiments, robot videos, automation showcases",
        { ai: 3, data: 1 },
        {
          ai: "Your 2AM groove in Question 12 is AI experiments—machine learning is your lane.",
          data:
            "Automation showcases in Question 12 feed your data instincts too.",
        }
      ),
    ],
  },
  {
    id: "q13",
    index: 12,
    prompt:
      "You have a free weekend with no plans. You decide to learn something new. What sounds most exciting?",
    section: "behavioral",
    options: [
      makeOption(
        13,
        "A",
        "Learning a design tool like Figma or advanced CSS",
        { frontend: 3, mobile: 1 },
        {
          frontend:
            "In Question 13 you jumped straight into design tooling—frontend magic.",
          mobile:
            "You explored UI craft in Question 13, which also boosts mobile UX skills.",
        }
      ),
      makeOption(
        13,
        "B",
        "Building a complex system like a mini database",
        { backend: 3, devops: 1 },
        {
          backend:
            "Question 13 had you architecting systems, aligned with backend engineering.",
          devops:
            "You tinkered with infrastructure in Question 13, a DevOps boost.",
        }
      ),
      makeOption(
        13,
        "C",
        "Analyzing a dataset to find cool insights",
        { data: 3, ai: 1 },
        {
          data:
            "Your Question 13 weekend plan is pure data exploration—exactly what analysts do.",
          ai: "You practice inference in Question 13, supporting ML growth.",
        }
      ),
      makeOption(
        13,
        "D",
        "Learning ethical hacking or how encryption works",
        { cybersecurity: 3, devops: 1 },
        {
          cybersecurity:
            "Question 13 showed you diving into security training—cybersecurity aligns.",
          devops:
            "Security fundamentals from Question 13 uplift DevOps skills too.",
        }
      ),
      makeOption(
        13,
        "E",
        "Building a simple mobile app for something you need",
        { mobile: 3, frontend: 1 },
        {
          mobile:
            "Question 13 had you crafting mobile solutions—mobile dev is your fit.",
          frontend:
            "You iterate on user needs in Question 13, supporting frontend empathy.",
        }
      ),
      makeOption(
        13,
        "F",
        "Setting up a home server or automating your smart home",
        { devops: 3, backend: 1, ai: 1 },
        {
          devops:
            "You automate infrastructure for fun in Question 13—pure DevOps energy.",
          backend:
            "Home server tinkering in Question 13 also reflects backend curiosity.",
          ai: "Smart home automation from Question 13 nods to applied AI skills.",
        }
      ),
      makeOption(
        13,
        "G",
        "Creating a simple game or interactive experience",
        { game: 3, frontend: 1 },
        {
          game:
            "You spend weekends building games per Question 13—game development suits you.",
          frontend:
            "Interactive experiences in Question 13 also flex frontend creativity.",
        }
      ),
      makeOption(
        13,
        "H",
        "Training a model to recognize something or make predictions",
        { ai: 3, data: 1 },
        {
          ai: "Question 13 had you training models for fun—AI is your sweet spot.",
          data:
            "You apply data to modeling in Question 13, building analytics strength.",
        }
      ),
    ],
  },
  {
    id: "q14",
    index: 13,
    prompt: "Which compliment would make you feel most proud?",
    section: "behavioral",
    options: [
      makeOption(
        14,
        "A",
        "\"This is the most beautiful thing I've seen\"",
        { frontend: 3, game: 1 },
        {
          frontend:
            "Question 14 validated that aesthetics drive you—frontend thrives on that.",
          game:
            "You aim for emotional wow moments in Question 14, similar to game dev goals.",
        }
      ),
      makeOption(
        14,
        "B",
        "\"I have no idea how you figured that out\"",
        { backend: 2, cybersecurity: 1, ai: 1 },
        {
          backend:
            "You love confounding logic wins in Question 14—backend problem-solver energy.",
          cybersecurity:
            "People marvel at your sleuthing in Question 14, akin to security breakthroughs.",
          ai: "You chase clever solutions in Question 14, aligning with AI experimentation.",
        }
      ),
      makeOption(
        14,
        "C",
        "\"You found something in this data nobody else saw\"",
        { data: 3, ai: 1 },
        {
          data:
            "Question 14 showed you light up when data reveals hidden stories—pure analytics joy.",
          ai: "You pride yourself on novel insights in Question 14, an ML indicator.",
        }
      ),
      makeOption(
        14,
        "D",
        "\"You saved us from a major security disaster\"",
        { cybersecurity: 3, devops: 1 },
        {
          cybersecurity:
            "Question 14 proved protecting people is your pride—cybersecurity is a fit.",
          devops:
            "Preventing disasters in Question 14 also mirrors DevOps heroics.",
        }
      ),
      makeOption(
        14,
        "E",
        "\"This app is so smooth and intuitive\"",
        { mobile: 2, frontend: 2 },
        {
          mobile:
            "In Question 14 you beam when apps feel smooth—mobile dev motivation.",
          frontend:
            "You take pride in intuitive experiences in Question 14, perfect for frontend.",
        }
      ),
      makeOption(
        14,
        "F",
        "\"Everything just works and never goes down\"",
        { devops: 3, backend: 1 },
        {
          devops:
            "Question 14 confirmed uptime is your love language—DevOps is home.",
          backend:
            "Reliability praise in Question 14 also fuels backend engineers.",
        }
      ),
      makeOption(
        14,
        "G",
        "\"I lost hours playing this - it's so engaging\"",
        { game: 3, frontend: 1 },
        {
          game:
            "Question 14 showed you live for player delight—game dev energy.",
          frontend:
            "You love crafting engaging experiences in Question 14, supporting frontend work.",
        }
      ),
      makeOption(
        14,
        "H",
        "\"This AI actually understands what I want\"",
        { ai: 3, data: 1 },
        {
          ai: "Question 14 proved each ML success feels magical to you—AI is a match.",
          data:
            "Delivering smart insights in Question 14 also feeds your data side.",
        }
      ),
    ],
  },
  {
    id: "q15",
    index: 14,
    prompt:
      "Five years from now, what would you want to be known for building?",
    section: "behavioral",
    options: [
      makeOption(
        15,
        "A",
        "Websites/interfaces that set design standards",
        { frontend: 3, mobile: 1 },
        {
          frontend:
            "In Question 15 you pictured leading interface design—frontend leadership.",
          mobile:
            "You envisioned responsive interfaces in Question 15, aligning with mobile design too.",
        }
      ),
      makeOption(
        15,
        "B",
        "Systems that power major platforms behind the scenes",
        { backend: 3, devops: 1 },
        {
          backend:
            "Question 15 had you dreaming of invisible engines—backend vision.",
          devops:
            "You saw yourself powering infrastructure in Question 15, echoing DevOps work.",
        }
      ),
      makeOption(
        15,
        "C",
        "Models or analyses that changed how people understand something",
        { data: 2, ai: 2 },
        {
          data:
            "You imagined influencing decisions through data in Question 15—analytics leadership.",
          ai: "You pictured impactful models in Question 15, aligned with AI ambitions.",
        }
      ),
      makeOption(
        15,
        "D",
        "Security tools that protect millions of people",
        { cybersecurity: 3, devops: 1 },
        {
          cybersecurity:
            "Question 15 showed your mission to safeguard people—cybersecurity focus.",
          devops:
            "You also considered secure tooling in Question 15, a DevOps concern.",
        }
      ),
      makeOption(
        15,
        "E",
        "An app with millions of daily users",
        { mobile: 3, frontend: 1 },
        {
          mobile:
            "Question 15 had you dreaming of mobile adoption—mobile dev life.",
          frontend:
            "You want broad user impact in Question 15, also a frontend driver.",
        }
      ),
      makeOption(
        15,
        "F",
        "Infrastructure that never goes down",
        { devops: 3, backend: 1 },
        {
          devops:
            "You set your sights on rock-solid systems in Question 15—DevOps at heart.",
          backend:
            "Always-on infrastructure in Question 15 also shows backend ambition.",
        }
      ),
      makeOption(
        15,
        "G",
        "A game people remember forever",
        { game: 3, frontend: 1 },
        {
          game:
            "Question 15 had you crafting unforgettable games—game dev destiny.",
          frontend:
            "You picture captivating experiences in Question 15, fueling frontend passion.",
        }
      ),
      makeOption(
        15,
        "H",
        "AI that actually helps humanity",
        { ai: 3, data: 1 },
        {
          ai: "In Question 15 you aimed for meaningful AI impact—ML engineering awaits.",
          data:
            "Helping people through insight in Question 15 also enables data leadership.",
        }
      ),
    ],
  },
];

export const TOTAL_QUESTIONS = QUESTIONS.length;

export const CAREER_ORDER: CareerPathKey[] = [
  "frontend",
  "backend",
  "data",
  "cybersecurity",
  "mobile",
  "devops",
  "game",
  "ai",
];

