import { AmthalLogo } from '@/images/logos';
import { GitHubIcon, LinkedInIcon, XIcon, IGIcon } from '@/components/icons';
import type { ResumeData } from '@/types/resume';

export const RESUME_DATA: ResumeData = {
  name: 'Vimal Govind Markkasseri',
  initials: 'VG',
  location: 'Manama, Bahrain GMT+3',
  locationLink: 'https://www.google.com/maps/place/bahrain',
  about:
    'Enterprise software engineer specializing in reliable ERP systems, .NET modernization, SQL Server, and professional agentic development.',
  summary:
    'Enterprise software engineer with 18+ years of experience across ERP delivery, modernization, and production operations. I design maintainable .NET and SQL Server systems, improve reliability and release workflows, and practice agentic development professionally, directing AI tools to generate code while owning architecture, review, testing, and delivery. My toolkit includes Codex, Claude Code, Grok, Semantic Kernel, and MCP (Model Context Protocol).',
  avatarUrl: 'https://avatars.githubusercontent.com/u/72629651?v=4',
  personalWebsiteUrl: 'https://cv.hellovg.win',
  contact: {
    email: 'hey@hellovg.win',
    social: [
      {
        name: 'GitHub',
        url: 'https://github.com/vimalgovind143',
        icon: GitHubIcon,
      },
      {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/vimalgovind/',
        icon: LinkedInIcon,
      },
      {
        name: 'X',
        url: 'https://x.com/vimalgovind',
        icon: XIcon,
      },
      {
        name: 'Instagram',
        url: 'https://instagram.com/vimalgovind',
        icon: IGIcon,
      },
    ],
  },
  education: [
    {
      school: 'NIIT, Bengaluru, India',
      degree: 'Diploma in Software Engineering',
      start: '2007',
      end: '2008',
    },
    {
      school: 'MEA Engineering College, Kerala, India',
      degree: "Bachelor's Degree in Information Technology",
      start: '2003',
      end: '2007',
    },
  ],
  work: [
    {
      company: 'Al Amthal Group BSC Closed, Manama, Bahrain',
      badges: ['Full-Time'],
      title: 'Support Manager',
      logo: AmthalLogo,
      start: '2016',
      end: 'Current',
      description:
        'Lead engineering support and operations for business-critical ERP applications and infrastructure, combining modernization delivery with production ownership.',
      achievements: [
        'Architected and executed legacy-system migrations to modern cloud infrastructure with zero downtime.',
        'Introduced automated deployment pipelines that reduced release cycles by 75%.',
        'Established proactive monitoring and incident practices that reduced critical system downtime by 90%.',
        'Practice agentic development professionally, directing AI tools to generate code while owning architecture, review, testing, and delivery. Use Codex, Claude Code, and Grok alongside Semantic Kernel and MCP in professional workflows.',
        'Mentor technical teams and define reliability, performance, and supportability standards across ERP products.',
      ],
    },
    {
      company: 'Al Amthal Group BSC Closed, Manama, Bahrain',
      badges: ['Full-Time'],
      title: 'Senior Software Engineer',
      logo: AmthalLogo,
      start: '2012',
      end: '2016',
      description:
        'Led architecture and feature delivery for ERP products spanning payroll, accounting, and inventory operations.',
      achievements: [
        'Designed a payroll engine for complex calculations, statutory deductions, and multi-jurisdiction requirements.',
        'Architected a multi-company accounting module with real-time general ledger processing and regulatory reporting.',
        'Led inventory features for warehouse optimization, real-time tracking, and automated reordering.',
        'Established architecture and code-quality practices adopted across the development team.',
      ],
    },
    {
      company: 'Al Amthal Group BSC Closed, Manama, Bahrain',
      badges: ['Full-Time'],
      title: 'Software Engineer',
      logo: AmthalLogo,
      start: '2008',
      end: '2012',
      description:
        'Core development team member contributing to the design and implementation of ERP modules. Gained deep expertise in enterprise software architecture, database optimization, and business logic implementation across payroll, accounting, and inventory domains.',
      achievements: [
        'Built and maintained business-critical modules across payroll, accounting, and inventory.',
        'Improved SQL Server data access and translated complex operating rules into maintainable application logic.',
      ],
    },
  ],
  skills: [
    '.NET Core',
    'ASP.NET',
    'Entity Framework Core',
    'HTML/CSS',
    'JavaScript',
    'React',
    'Angular',
    'TypeScript',
    'REST APIs',
    'Web APIs',
    'SignalR',
    'Microservices Architecture',
    'Clean Architecture',
    'SOLID Principles',
    'Docker',
    'Kubernetes',
    'Azure',
    'Cloud Infrastructure',
    'Git',
    'SQL Server',
    'Database Design',
    'System Architecture',
    'ERP Systems',
    'Enterprise Software',
    'Accounting Systems',
    'Payroll Systems',
    'Inventory Management',
    'Business Process Analysis',
    'Performance Optimization',
    'Agentic Development',
    'Codex',
    'Claude Code',
    'Grok',
    'MCP',
    'Semantic Kernel',
    'Azure OpenAI',
    'Microsoft.Extensions.AI',
    'AI Agents',
    'Function Calling',
    'RAG',
  ],
  projects: [
    {
      title: 'Enterprise Payroll System',
      domain: 'Payroll',
      brief: {
        title: 'Enterprise payroll system',
        result: '50% faster runs',
        summary:
          'A formula-based salary engine for several companies, covering allowances, deductions and statutory rules.',
      },
      role: 'Backend engineering and domain design',
      impact: '50% faster payroll processing with statutory controls',
      confidential: true,
      techStack: ['ASP.NET Core', 'SQL Server', 'Entity Framework', 'REST APIs'],
      description:
        'Developed and maintained a comprehensive payroll management system handling multi-company operations with complex tax calculations and statutory compliance. Implemented formula-based salary computation engine supporting various compensation structures, allowances, deductions, and regulatory requirements across Middle Eastern markets. Automated payroll cycles reduced processing time by 50% while maintaining 100% compliance with local labor laws and tax regulations.',
      logo: AmthalLogo,
    },
    {
      title: 'System Modernization: Legacy to .NET Core',
      domain: 'Modernization',
      brief: {
        title: 'Legacy ERP to .NET Core',
        result: '60% faster system',
        summary:
          'Moved monolithic ERP applications to .NET Core with Clean Architecture, containers and cloud deployment.',
      },
      role: 'Technical leadership and architecture',
      impact: '60% faster performance and 75% shorter deployment cycles',
      confidential: true,
      techStack: [
        'ASP.NET Core',
        'Entity Framework Core',
        'Clean Architecture',
        'Microservices',
        'Docker',
        'Azure',
      ],
      description:
        'Led comprehensive modernization of legacy ERP systems to .NET Core architecture, implementing Clean Architecture principles and microservices patterns. Successfully migrated monolithic applications to distributed system design with containerization and cloud deployment. Achieved 60% performance improvement, 75% reduction in deployment time, and significantly improved system maintainability and scalability.',
      logo: AmthalLogo,
    },
    {
      title: 'Integrated Accounting System',
      domain: 'Finance',
      brief: {
        title: 'Integrated accounting system',
        result: 'Real-time ledger',
        summary:
          'A multi-company general ledger with inter-company reconciliation, period-end closing and audit trails.',
      },
      role: 'Architecture and backend engineering',
      impact: 'Real-time multi-company accounting with auditable processing',
      confidential: true,
      techStack: ['ASP.NET Core', 'SQL Server', 'Entity Framework', 'Angular', 'REST APIs'],
      description:
        'Architected multi-company general ledger system with real-time transaction processing, inter-company reconciliation, and comprehensive financial reporting. Implemented sophisticated features including period-end closing automation, budget variance analysis, and compliance reporting for regulatory agencies. The system supports concurrent user operations with transaction integrity and audit trail capabilities.',
      logo: AmthalLogo,
    },
    {
      title: 'Enterprise Trading & Sales Management Platform',
      domain: 'Sales',
      brief: {
        title: 'Trading and sales platform',
        result: 'Automated pricing',
        summary:
          'Versioned contracts, formula-based pricing, multi-currency billing and settlement for complex trades.',
      },
      role: 'Solution architecture and full-stack delivery',
      impact: 'Automated pricing, billing, and settlement for complex trades',
      confidential: true,
      techStack: ['ASP.NET Core', 'SQL Server', 'Angular', 'Redis', 'Web APIs'],
      description:
        'Architected a sophisticated trading and sales platform with dynamic contract management, formula-based pricing engines, and advanced billing capabilities. Implemented customizable contract templates with version control, real-time market data integration, multi-currency support, and automated billing cycles. The system provides comprehensive financial reporting and settlement management for complex trade transactions.',
      logo: AmthalLogo,
    },
    {
      title: 'Inventory Management Platform',
      domain: 'Operations',
      brief: {
        title: 'Inventory management platform',
        result: 'Live stock',
        summary:
          'Stock tracking across several warehouses, with safety-stock calculations and automated reordering.',
      },
      role: 'Backend engineering and data design',
      impact: 'Real-time stock visibility across multiple warehouses',
      confidential: true,
      techStack: ['ASP.NET Core', 'SQL Server', 'REST APIs'],
      description:
        'Built a scalable inventory management system featuring real-time stock tracking across multiple warehouses, automated reordering with safety stock calculations, and comprehensive inventory reporting. Implemented demand forecasting algorithms to optimize stock levels and reduce carrying costs. Real-time synchronization ensures accurate inventory visibility across all business units.',
      logo: AmthalLogo,
    },
    {
      title: 'Microfinance Management System',
      domain: 'Lending',
      brief: {
        title: 'Microfinance management system',
        result: 'Full audit trail',
        summary:
          'Loan workflows, custom repayment schedules, collateral and automated payment reconciliation.',
      },
      role: 'Full-stack engineering',
      impact: 'Controlled loan workflows with reconciliation and audit trails',
      confidential: true,
      techStack: ['ASP.NET', 'SQL Server', 'Entity Framework', 'REST APIs', 'Angular'],
      description:
        'Developed a comprehensive microfinance platform with advanced loan management, customizable repayment schedules, and borrower portfolio tracking. Implemented sophisticated features including credit assessment algorithms, collateral management, loan disbursement workflows, and regulatory compliance reporting. The system handles complex lending scenarios with automated payment reconciliation and comprehensive audit trails.',
      logo: AmthalLogo,
    },
    {
      title: 'Semantic Kernel ERP Workflow Assistant',
      domain: 'Applied AI',
      brief: {
        title: 'ERP workflow assistant',
        result: 'Human-reviewed',
        summary:
          'An assistant design that looks up balances, explains payroll exceptions and drafts approvals. A person reviews every sensitive action.',
      },
      role: 'Solution architecture and workflow design',
      impact: 'Human-reviewed automation for support and approval workflows',
      confidential: true,
      techStack: ['Semantic Kernel', 'Azure OpenAI', '.NET Core', 'Function Calling', 'SQL Server'],
      description:
        'Designed a practical AI assistant concept for ERP workflows using Semantic Kernel native plugins, Azure OpenAI chat completion, and function calling. The assistant pattern focuses on support-friendly automation such as retrieving customer balances, explaining payroll exceptions, drafting approval summaries, and routing operational requests with human review before sensitive actions.',
      logo: AmthalLogo,
    },
    {
      title: 'Document Processing & Workflow Automation',
      domain: 'Workflow',
      brief: {
        title: 'Document processing and approvals',
        result: 'Traceable approvals',
        summary: 'Automated routing, validation rules and approval workflows with audit logging.',
      },
      role: 'Workflow architecture and full-stack engineering',
      impact: 'Less manual routing with traceable approvals and validation',
      confidential: true,
      techStack: ['ASP.NET Core', 'SQL Server', 'Angular', 'REST APIs', 'Business Rules Engine'],
      description:
        'Built an enterprise document processing system for automated routing, approval workflows, and business rule execution. Implemented intelligent form processing with validation rules, automated approval routing based on document criteria, and comprehensive audit logging. The system streamlined document-intensive processes and reduced manual processing overhead significantly.',
      logo: AmthalLogo,
    },
    {
      title: 'Real-Time Analytics & Reporting Dashboard',
      domain: 'Analytics',
      brief: {
        title: 'Reporting dashboards',
        result: 'Live KPIs',
        summary: 'Operational and executive reporting with ad-hoc queries and trend analysis.',
      },
      role: 'Backend and reporting engineering',
      impact: 'Operational and executive KPIs available in real time',
      confidential: true,
      techStack: ['ASP.NET Core', 'SQL Server', 'Data Analytics'],
      description:
        'Developed a comprehensive business intelligence platform providing real-time dashboards, executive reporting, and operational analytics. Implemented efficient data aggregation pipelines, interactive visualizations, and ad-hoc reporting capabilities. The system enables data-driven decision-making with performance metrics, trend analysis, and business KPI tracking.',
      logo: AmthalLogo,
    },
  ],
  career: [
    {
      period: '2008 to 2012',
      heading: 'I built the modules',
      text: 'Software Engineer. I turned operating rules for payroll, accounting and inventory into application logic people could maintain.',
      points: [
        { label: 'Business-critical ERP modules' },
        { label: 'Faster SQL Server data access' },
      ],
      adds: 'Modules',
      yearsIn: 4,
    },
    {
      period: '2012 to 2016',
      heading: 'I designed the systems',
      text: 'Senior Software Engineer. I led architecture and delivery, and set code practices the whole team adopted.',
      points: [
        { label: 'Payroll engine for several jurisdictions' },
        { label: 'Multi-company accounting with a real-time ledger' },
        { label: 'Warehouse tracking and automated reordering' },
      ],
      adds: 'Architecture',
      yearsIn: 8,
    },
    {
      period: '2016 to today',
      heading: 'I run and modernize the platform',
      text: 'Support Manager. I lead engineering support and operations, move legacy systems to modern infrastructure, and mentor technical teams.',
      points: [
        { label: 'Cloud migration', figure: 'Zero downtime' },
        { label: 'Release cycle', figure: '75% shorter' },
        { label: 'Critical downtime', figure: '90% lower' },
      ],
      adds: 'Operations and modernization',
      yearsIn: 18,
    },
    {
      period: 'Now',
      heading: 'I direct AI agents as part of delivery',
      text: 'Coding agents write part of the code. I own the architecture, review, testing and release.',
      points: [
        { label: 'Claude Code, Codex and Grok for development' },
        { label: 'Semantic Kernel and MCP in professional workflows' },
      ],
      adds: 'AI-assisted delivery',
      yearsIn: 18,
    },
  ],
} as const satisfies ResumeData;
