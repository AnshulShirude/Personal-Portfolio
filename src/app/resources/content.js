const person = {
  firstName: "Anshul",
  lastName: "Shirude",
  get name() {
    return `${this.firstName} ${this.lastName}`;
  },
  role: "Software Engineer",
  avatar: "/images/avatar.jpg",
  email: "apshirude28@gmail.com",
  languages: ["English", "Hindi"],
};

const newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}&apos;s Newsletter</>,
  description: (
    <>
      I occasionally write about design, technology, and share thoughts on the intersection of
      creativity and engineering.
    </>
  ),
};

const social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "Resume",
    icon: "document",
    link: "https://drive.google.com/file/d/1Pv1h8Zs_ia37WY2KRLjwjufyp0DDD4kv/view?usp=sharing",
  },
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/AnshulShirude",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/anshul-shirude/",
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Hello 👋</>,
  subline: (
    <>
      I&apos;m Anshul, a Software Engineer II at Dell Technologies building large-scale asset
      crawlers and applied AI diagnostic systems across 350k+ customer assets. I&apos;m pursuing an M.S. 
      in AI at Georgia Tech and building an AI based credit card router to pick the optimal credit card for the merchant.
    </>
  ),
};

const about = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I&apos;m a Software Engineer II at Dell Technologies working at the intersection of
        full-stack infrastructure and applied AI. I&apos;m passionate about building reliable
        large-scale systems, AI agents, and practical software products—and I&apos;m currently
        pursuing my M.S. in Artificial Intelligence at Georgia Tech.
      </>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "Dell Technologies",
        timeframe: "Aug 2026 - Present",
        role: "Software Engineer II",
        technologies: "Python, Java, Docker, Jenkins",
        achievements: [
          <>
            Engineered an internal AI agent diagnostic toolkit to investigate crawl failures
            across <strong>350k+</strong> Dell assets, correlating production logs with ServiceNow
            incident data to automate root-cause analysis across the engineering team.
          </>,
          <>
            Developed secure credential-injection middleware that isolates sensitive secrets from
            LLM context windows, enabling automated infrastructure updates while maintaining
            credential security.
          </>,
          <>
            Architected an automated deployment pipeline using SHA-256-verified, cached
            Artifactory bundles, replacing manual Puppet synchronization and ensuring 100%
            consistency between crawler deployments and remote scripts.
          </>,
        ],
        images: [],
      },
      {
        company: "Dell Technologies",
        timeframe: "Jul 2025 - Aug 2026",
        role: "Full Stack Networking Engineer",
        technologies: "Python, TypeScript, Kubernetes, Ansible",
        achievements: [
          <>
            Designed a Go and Kubernetes telemetry pipeline streaming SONiC switch metrics to
            Dell CloudIQ, featuring automated agent registration, dynamic key management, and
            Prometheus autoscaling.
          </>,
          <>
            Automated validation and DHCP relay integration across <strong>50+</strong>{" "}
            infrastructure blueprints on Dell AI SONiC switches in Kubernetes, improving
            configuration accuracy and reducing errors by <strong>20%</strong>.
          </>,
          <>
            Led Python development of customer-facing Ansible playbooks to streamline enterprise
            blueprint deployments.
          </>,
        ],
        images: [],
      },
      {
        company: "Moody's Analytics / Numerated",
        timeframe: "Aug - Dec 2024",
        role: "Full-Stack Software Developer Co-op",
        technologies: "React, TypeScript, Python, Jinja",
        achievements: [
          <>
            Built a real-time email template preview editor using React, Jinja, and Python,
            enabling dynamic data model translations and saving approximately <strong>30 minutes</strong>{" "}
            per email configuration across <strong>200+</strong> enterprise clients.
          </>,
          <>
            Boosted React UI rendering efficiency by <strong>48%</strong> for Citi Bank clients by
            integrating Handsontable, reducing latency from 2.3s to 1.2s for{" "}
            <strong>10,000+</strong> daily active users.
          </>,
        ],
        images: [],
      },
      {
        company: "Dell Technologies",
        timeframe: "May - Aug 2024",
        role: "Software Developer Intern",
        technologies: "Python, Java, MongoDB, Jira, ServiceNow",
        achievements: [
          <>
            Resolved <strong>300k+</strong> virtual machine failures (22% of crawls) by building
            MongoDB aggregation pipelines integrated into a REST API service linking policies and
            failure records across Jira and ServiceNow.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Education",
    institutions: [
      {
        name: "Georgia Institute of Technology",
        timeframe: "Sep 2026 - Present",
        gpa: "4.0/4.0",
        description: <>Master of Science in Artificial Intelligence</>,
      },
      {
        name: "Northeastern University",
        timeframe: "Sep 2021 - May 2025",
        description: <>Bachelor of Science in Computer Science</>,
        gpa: "3.8/4.0",
        achievements: "Summa Cum Laude, Dean's List, Honors",
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Languages",
        description: <>Python, Java, JavaScript, TypeScript, Go, SQL, Bash</>,
        images: [],
      },
      {
        title: "AI/ML",
        description: <>RAG, LangChain, AI Agents, NumPy, Pandas, PyTorch</>,
        images: [],
      },
      {
        title: "Frameworks",
        description: <>React, Next.js, Express, Node.js, FastAPI, Django, Flask, Jinja</>,
        images: [],
      },
      {
        title: "Tools",
        description: <>Git, Kubernetes, Jenkins, Docker, AWS, Linux, Prometheus</>,
        images: [],
      },
      {
        title: "Databases",
        description: <>PostgreSQL, MySQL, MongoDB, Redis, pgvector</>,
        images: [],
      },
    ],
  },
};

const blog = {
  path: "/clubs",
  label: "Clubs",
  title: "Clubs",
  description: `Read what ${person.name} has been up to recently`,
  // Create new club posts by adding a new .mdx file to app/clubs/posts
  // All posts will be listed on the /clubs route
};

const work = {
  path: "/projects",
  label: "Projects",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/projects/posts
  // All projects will be listed on the /home and /projects routes
};

const georgiaTech = {
  path: "/georgia-tech",
  label: "Georgia Tech",
  title: `Georgia Tech – ${person.name}`,
  description: `M.S. in Artificial Intelligence coursework and projects at Georgia Institute of Technology`,
};

const gallery = {
  path: "/hobbies",
  label: "Hobbies",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, georgiaTech, gallery };
