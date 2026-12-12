/**
 * Central Portfolio Configuration — Shivam Yadav
 * ---------------------------------------------------------------------------
 */

export interface ProjectItem {
  name: string;
  category: 'WordPress & Shopify Websites' | 'PHP & Laravel Websites';
  url: string;
  domain: string;
  accent: string;
}

export const PORTFOLIO_CONFIG = {
  // Personal Profile
  name: 'Shivam Yadav',
  nameUpper: 'SHIVAM YADAV',
  shortName: 'SHIVAM',
  initials: 'SY',
  pronouns: 'He/Him',
  handle: '@shivxx · He/Him',
  wallTitle: 'SHIVAM YADAV',
  wallSubtitle: 'SOFTWARE DEVELOPER | PHP & LARAVEL DEVELOPER',

  // Professional Identity
  title: 'Software Developer | PHP & Laravel Developer',
  headline: 'Building Scalable • Secure • High-Performance Web Applications',
  company: 'Rentease Limited',
  position: 'Software Developer @ Rentease Limited',
  location: 'Mumbai, Maharashtra, India',
  educationInstitution: "MCT's Rajiv Gandhi Institute Of Technology",
  educationDegree: 'Degree & Course (Editable)',
  educationPassingYear: 'Passing Year (Editable)',
  availability: 'OPEN TO OPPORTUNITIES',

  // Contact & Social Links
  email: 'codewithshivxx@gmail.com',
  githubUrl: 'https://github.com/shivxx',
  githubDisplay: 'github.com/shivxx',
  linkedinUrl: 'https://www.linkedin.com/in/shivxx/',
  linkedinDisplay: 'linkedin.com/in/shivxx',
  resumeUrl: '#', // Editable placeholder for Resume PDF

  // Complete About Me Introduction
  aboutParagraphs: [
    'I am a passionate Software Developer specializing in PHP and Laravel, focused on building scalable, secure, and high-performance web applications. I turn business requirements into practical software solutions through clean code and structured development practices.',
    'My technical foundation includes PHP, Core PHP, Laravel, MySQL, JavaScript, HTML5, CSS3, RESTful APIs, JSON, and MVC architecture. I work across backend development and frontend integration to create reliable, maintainable, responsive applications.',
    'My development work includes building dynamic web modules, implementing CRUD functionality, designing and integrating RESTful APIs, and managing relational databases using MySQL and Eloquent ORM. I am familiar with authentication, authorization, session management, form validation, database relationships, migrations, and web security practices.',
    'I have contributed to projects across different domains, including a food discovery platform and a pharmaceutical website. This work involved understanding requirements, developing application modules, implementing search and filtering, managing product and content data, integrating backend and frontend components, and troubleshooting technical issues. I value collaboration and clear communication to deliver dependable solutions.',
    'I am committed to continuous learning and strengthening my technical skills by exploring better development approaches, improving code quality, and keeping up with evolving web technologies. I enjoy solving problems, learning from feedback, and taking ownership of tasks from requirements through implementation and testing.',
    'I am interested in opportunities where I can contribute to meaningful products, collaborate with an engineering team, and continue growing as a developer.',
  ],

  // Categorized Technical Skills
  skillCategories: [
    {
      category: 'Programming Languages',
      items: ['PHP', 'JavaScript', 'SQL'],
    },
    {
      category: 'Frameworks & Libraries',
      items: ['Laravel', 'Bootstrap', 'jQuery'],
    },
    {
      category: 'Backend Development',
      items: ['Core PHP', 'RESTful APIs', 'JSON', 'MVC Architecture', 'Eloquent ORM'],
    },
    {
      category: 'Databases',
      items: ['MySQL', 'Database Design', 'Query Optimization'],
    },
    {
      category: 'Frontend Development',
      items: ['HTML5', 'CSS3', 'AJAX', 'Responsive Web Design'],
    },
    {
      category: 'Development Tools',
      items: ['Git', 'GitHub', 'Composer', 'Postman', 'VS Code', 'phpMyAdmin'],
    },
    {
      category: 'Development Practices',
      items: [
        'CRUD Operations',
        'Authentication',
        'Authorization',
        'Session Management',
        'Form Validation',
        'Database Relationships',
        'Migrations',
        'Web Security',
        'Debugging',
        'Clean and Maintainable Code',
      ],
    },
  ],

  // Professional Experience
  experience: {
    company: 'Rentease Limited',
    position: 'Software Developer',
    specialization: 'PHP and Laravel Development',
    location: 'Mumbai, Maharashtra, India',
    responsibilities: [
      'Developing scalable web applications.',
      'PHP and Laravel development.',
      'Backend application development.',
      'Creating dynamic web modules.',
      'Implementing CRUD functionality.',
      'Developing and integrating RESTful APIs.',
      'MySQL database management.',
      'Eloquent ORM.',
      'Authentication and authorization.',
      'Session management.',
      'Form validation.',
      'Database relationships and migrations.',
      'Frontend and backend integration.',
      'Debugging and troubleshooting.',
      'Maintaining clean and structured code.',
    ],
  },

  // All 8 Projects grouped into 2 categories
  projectCategories: [
    {
      title: 'WordPress & Shopify Websites' as const,
      projects: [
        {
          name: 'Wedzy',
          category: 'WordPress & Shopify Websites' as const,
          url: 'https://wedzy.co/',
          domain: 'wedzy.co',
          accent: '#39d98a',
        },
        {
          name: 'Wittyfluence AI',
          category: 'WordPress & Shopify Websites' as const,
          url: 'https://wittyfluence.ai/',
          domain: 'wittyfluence.ai',
          accent: '#f7b955',
        },
        {
          name: 'Mashrise',
          category: 'WordPress & Shopify Websites' as const,
          url: 'https://www.mashrise.com/',
          domain: 'mashrise.com',
          accent: '#53c7ff',
        },
      ],
    },
    {
      title: 'PHP & Laravel Websites' as const,
      projects: [
        {
          name: 'Get Discovr AI',
          category: 'PHP & Laravel Websites' as const,
          url: 'https://www.getdiscovr.ai/',
          domain: 'getdiscovr.ai',
          accent: '#2dd4bf',
        },
        {
          name: 'OLL',
          category: 'PHP & Laravel Websites' as const,
          url: 'https://oll.co/',
          domain: 'oll.co',
          accent: '#ff7ab8',
        },
        {
          name: 'Unicare Remedies',
          category: 'PHP & Laravel Websites' as const,
          url: 'https://unicareremedies.com/',
          domain: 'unicareremedies.com',
          accent: '#39d98a',
        },
        {
          name: 'MediaSpace',
          category: 'PHP & Laravel Websites' as const,
          url: 'https://mediaspace.co.in/',
          domain: 'mediaspace.co.in',
          accent: '#53c7ff',
        },
        {
          name: 'Cookfinders',
          category: 'PHP & Laravel Websites' as const,
          url: 'https://www.cookfinders.com/index.php',
          domain: 'cookfinders.com',
          accent: '#ff6b6b',
        },
      ],
    },
  ],

  // Technical Expertise
  expertise: [
    'Scalable Web Applications',
    'Secure Backend Development',
    'High-Performance Applications',
    'RESTful API Integration',
    'Relational Database Management',
    'Authentication and Authorization',
    'Responsive Web Development',
    'Application Debugging',
    'Clean Code Practices',
  ],

  // Professional Objective
  objective: [
    'My goal is to continue improving my software development skills, build scalable and secure applications, explore better development approaches, and contribute to meaningful software products.',
    'I enjoy solving technical problems, learning from feedback, collaborating with engineering teams, and taking ownership of tasks from requirements through implementation and testing.',
  ],

  // Open to Opportunities
  openRoles: [
    'PHP Developer',
    'Laravel Developer',
    'Backend Developer',
    'Software Developer',
    'Web Developer',
  ],

  // URLs mapped to the 6 framed wall posters in the 3D room
  projectUrls: [
    'https://wedzy.co/',
    'https://wittyfluence.ai/',
    'https://www.mashrise.com/',
    'https://www.getdiscovr.ai/',
    'https://oll.co/',
    'https://unicareremedies.com/',
  ],
};
