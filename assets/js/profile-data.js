window.PORTFOLIO_DATA = {
  person: {
    name: "Folarin Favour Olaoluwapo",
    shortName: "Folarin Favour",
    initials: "FFO",
    title: "Cloud Engineer | AWS | DevOps | Infrastructure Automation",
    cardTitle: "Cloud Engineer · AWS & FinOps",
    tagline:
      "Designing cost-efficient, secure AWS architectures aligned with business decisions.",
    heroPitch:
      "I design, automate, and secure AWS cloud infrastructure built around real business outcomes — reducing cloud spend by 60% in production through intentional architecture trade-offs, serverless automation, and FinOps guardrails.",
    location: "Nigeria | Open to Remote",
    email: "folarin.aws@gmail.com",
    phone: "+234 705 327 5488",
    rawPhone: "07053275488",
    avatarPath: "assets/avatar.jpg",
    profiles: {
      medium: {
        label: "Medium",
        handle: "@folarinfavourolaoluwapo",
        url: "https://medium.com/@folarinfavourolaoluwapo"
      },
      github: {
        label: "GitHub",
        handle: "Mr-ffo",
        url: "https://github.com/Mr-ffo"
      },
      linkedin: {
        label: "LinkedIn",
        handle: "Folarin Favour Olaoluwapo",
        url: "https://www.linkedin.com/search/results/all/?keywords=Folarin%20Favour%20Olaoluwapo"
      }
    }
  },

  metrics: [
    {
      value: "60%",
      label: "AWS Cost Reduction",
      detail: "Achieved at eFarming via serverless redesign & S3 lifecycle governance"
    },
    {
      value: "100+",
      label: "Courses Powered",
      detail: "Production S3 + CloudFront media delivery & automated video processing"
    },
    {
      value: "7+",
      label: "AWS Case Studies",
      detail: "Published end-to-end cloud & DevOps builds on Medium"
    },
    {
      value: "$50",
      label: "FinOps Thresholds",
      detail: "Proactive CloudWatch billing guardrails & least-privilege IAM"
    }
  ],

  decisionPillars: [
    {
      tag: "01 · Business-First Architecture",
      title: "Architecture Guided by Trade-Offs, Not Hype",
      description:
        "Before committing to managed services, I prototype and benchmark options against real workload volume, cost, and team maintenance capacity — such as choosing AWS Lambda + FFmpeg over AWS MediaConvert at eFarming to cut costs and complexity."
    },
    {
      tag: "02 · Cloud FinOps & Cost Optimization",
      title: "60% Cloud Spend Reduction in Production",
      description:
        "I treat cost as a first-class architectural requirement: S3 lifecycle policies with Glacier archiving, automatic 7-day expiry for temporary media, right-sized compute, and automated $50 CloudWatch billing alerts."
    },
    {
      tag: "03 · Security & Governance",
      title: "Least-Privilege & Continuous Threat Detection",
      description:
        "Every workload starts with scoped IAM policies across management and development teams, Secrets Manager for credentials, CloudFront Origin Access Control (OAC), and GuardDuty threat monitoring."
    },
    {
      tag: "04 · Infrastructure as Code & CI/CD",
      title: "Repeatable, Zero-Manual-Step Delivery",
      description:
        "Infrastructure is codified with Terraform and Pulumi using S3 remote state and DynamoDB locking, paired with automated GitHub Actions, AWS CodePipeline, and CodeBuild delivery."
    }
  ],

  summary:
    "Cloud Engineer with hands-on production experience designing, automating, and securing AWS infrastructure. At eFarming, reduced monthly AWS cloud expenditure by 60% through intentional architectural trade-offs, serverless video processing, S3/Glacier lifecycle governance, and FinOps controls supporting 100+ courses. Skilled in AWS networking, least-privilege IAM, Infrastructure as Code (Terraform, Pulumi), CI/CD pipelines (GitHub Actions, CodePipeline, CodeBuild), containerization (Docker, ECS, ECR, Kubernetes fundamentals), and AI/RAG integration (Amazon Bedrock).",

  experience: [
    {
      company: "eFarming",
      url: "https://eFarm.ing",
      role: "Backend and Cloud Engineer",
      period: "October 2025 – Present",
      location: "Nigeria | Remote",
      highlight: "60% AWS Bill Reduction",
      bullets: [
        "Reduced monthly AWS cloud costs by 60% through serverless architectural optimization, S3 lifecycle governance, and cost-conscious service selection.",
        "Evaluated AWS MediaConvert by building a working prototype, then selected a simpler AWS Lambda + FFmpeg architecture based on processing volume, cost, complexity, and operational needs.",
        "Architected and deployed an event-driven serverless video-branding pipeline using AWS Lambda, FFmpeg, Amazon S3, CloudFront, Node.js, and Express to automatically prepend branded introductions to course preview videos across 100+ courses.",
        "Engineered a cost-conscious storage workflow using S3 lifecycle policies and Amazon S3 Glacier to transition and automatically delete temporary tutor introduction videos after 7 days.",
        "Managed S3-based application and video storage with CloudFront CDN delivery, integrating AWS infrastructure with Node.js, Express, and MongoDB backend services.",
        "Implemented least-privilege IAM access for management and development teams and configured CloudWatch logging and billing alerts, including a $50 monthly cost threshold."
      ]
    },
    {
      company: "Ignite Academy",
      url: "",
      role: "Web Development Tutor",
      period: "April 2025 – August 2025",
      location: "Nigeria | Remote",
      highlight: "Cloud & Web Mentorship",
      bullets: [
        "Taught HTML, CSS, JavaScript, responsive design, and modern frontend development practices.",
        "Mentored learners through building real-world websites from scratch with structured code reviews.",
        "Introduced students to AWS and cloud computing fundamentals, providing hands-on exposure to cloud deployment workflows.",
        "Translated complex engineering and cloud concepts into practical, project-based technical instruction."
      ]
    },
    {
      company: "Cloud Enthusiast",
      url: "",
      role: "Software Engineer Intern",
      period: "September 2024 – 2024",
      location: "Canada | Remote",
      highlight: "Full-Stack & API Delivery",
      bullets: [
        "Contributed to backend and frontend development of a social web and mobile application serving a Canadian community.",
        "Collaborated with cross-functional teams to build product features, integrate REST APIs, and improve web and mobile user experience.",
        "Gained practical exposure to cloud-based application architecture and collaborative production engineering."
      ]
    }
  ],

  projects: [
    {
      title: "Serverless Video Branding Pipeline — AWS Lambda & FFmpeg",
      year: "2026",
      category: "serverless",
      categoryLabel: "Serverless & FinOps",
      stack: ["AWS Lambda", "FFmpeg", "Amazon S3", "CloudFront", "IAM", "CloudWatch"],
      businessProblem:
        "Automate branded video intros for 100+ courses without paying high per-minute managed transcoding fees.",
      engineeringDecision:
        "Prototyped AWS MediaConvert first, then built an asynchronous, idempotent Lambda + FFmpeg pipeline triggered by S3 events with strict IAM scoping.",
      outcome:
        "Production-ready automated media pipeline with significant cost savings and full CloudWatch observability.",
      url: "https://medium.com/@folarinfavourolaoluwapo/building-a-production-ready-serverless-video-branding-pipeline-on-aws-with-lambda-ffmpeg-s3-and-017730dedf94"
    },
    {
      title: "Infrastructure as Code & Cloud Automation — Terraform & Pulumi",
      year: "2026",
      category: "iac",
      categoryLabel: "IaC & CI/CD",
      stack: ["Terraform", "Pulumi", "Amazon S3", "CloudFront OAC", "DynamoDB", "CodePipeline"],
      businessProblem:
        "Eliminate manual AWS console drift and insecure public S3 buckets during static and web deployments.",
      engineeringDecision:
        "Codified S3 + CloudFront with Origin Access Control (OAC) in Pulumi/Terraform backed by S3 remote state and DynamoDB state locking.",
      outcome:
        "Repeatable, locked, and zero-public-bucket static hosting ready for production CI/CD.",
      url: "https://medium.com/@folarinfavourolaoluwapo/building-a-secure-static-website-on-aws-with-pulumi-s3-cloudfront-and-origin-access-control-db53e6e0a8d8"
    },
    {
      title: "AWS CI/CD Pipeline — CodePipeline, CodeBuild & GitHub Actions",
      year: "2025",
      category: "iac",
      categoryLabel: "IaC & CI/CD",
      stack: ["AWS CodePipeline", "AWS CodeBuild", "GitHub Actions", "IAM", "S3"],
      businessProblem:
        "Manual deployments slowed release velocity and increased human error across application updates.",
      engineeringDecision:
        "Built automated build, test, and deployment pipelines integrating GitHub Actions with AWS CodePipeline and CodeBuild.",
      outcome:
        "Consistent, repeatable deployments with reduced manual release steps and faster feedback loops.",
      url: "https://medium.com/@folarinfavourolaoluwapo/from-code-to-cloud-building-a-ci-cd-pipeline-with-aws-github-actions-b8cf3ac2048a"
    },
    {
      title: "Containerized Application Deployment — Docker, Amazon ECS & ECR",
      year: "2025",
      category: "architecture",
      categoryLabel: "Containers & Architecture",
      stack: ["Docker", "Amazon ECS", "Amazon ECR", "Elastic Beanstalk", "AWS VPC"],
      businessProblem:
        "Ensure environment parity between local development and cloud production workloads.",
      engineeringDecision:
        "Containerized the web application with Docker, managed versioned images in Amazon ECR, and deployed to managed AWS container services.",
      outcome:
        "Portable, reproducible container deployments with streamlined image lifecycle management.",
      url: "https://medium.com/@folarinfavourolaoluwapo/zero-to-production-deploying-a-docker-web-app-on-aws-elastic-beanstalk-a11435e65950"
    },
    {
      title: "AWS Cloud Security & Threat Detection",
      year: "2025",
      category: "security",
      categoryLabel: "Cloud Security",
      stack: ["AWS IAM", "AWS Secrets Manager", "Amazon GuardDuty", "CloudWatch"],
      businessProblem:
        "Protect cloud accounts from leaked credentials, over-permissive roles, and undetected anomalous activity.",
      engineeringDecision:
        "Implemented least-privilege IAM boundaries, centralized secret rotation in Secrets Manager, and continuous threat monitoring via GuardDuty.",
      outcome:
        "Hardened cloud security posture with centralized alerting and zero hardcoded secrets.",
      url: "https://medium.com/@folarinfavourolaoluwapo/aws-security-series-2-building-a-security-monitoring-system-5ebbbc7c8812"
    },
    {
      title: "Three-Tier Web Application Architecture on AWS",
      year: "2025",
      category: "architecture",
      categoryLabel: "Containers & Architecture",
      stack: ["AWS VPC", "EC2", "Amazon RDS", "Load Balancing", "Security Groups"],
      businessProblem:
        "Design a resilient, isolated cloud network separating public ingress from compute and database tiers.",
      engineeringDecision:
        "Architected custom VPC public/private subnets, tiered Security Groups, EC2 application servers, and private RDS database layers.",
      outcome:
        "Scalable, defense-in-depth three-tier architecture following AWS Well-Architected principles.",
      url: "https://medium.com/@folarinfavourolaoluwapo/building-a-full-scale-three-tier-web-app-on-aws-from-scratch-72efa298df2a"
    },
    {
      title: "AI-Powered RAG Application — Amazon Bedrock & AWS",
      year: "2025",
      category: "ai",
      categoryLabel: "Cloud AI & Backend",
      stack: ["Amazon Bedrock", "OpenSearch Serverless", "Amazon S3", "Node.js"],
      businessProblem:
        "Enable context-aware AI responses grounded in private organizational documents without managing LLM infrastructure.",
      engineeringDecision:
        "Combined Amazon Bedrock foundation models with S3 document ingestion, OpenSearch Serverless vector retrieval, and a Node.js backend.",
      outcome:
        "Serverless, scalable Retrieval-Augmented Generation (RAG) chatbot architecture.",
      url: "https://medium.com/@folarinfavourolaoluwapo/building-a-personalized-rag-chatbot-web-app-using-amazon-bedrock-s3-and-node-js-6f2fc68bd570"
    }
  ],

  skills: [
    {
      category: "Cloud Computing & AWS",
      level: "Advanced",
      items: [
        "AWS",
        "EC2",
        "Amazon S3",
        "CloudFront",
        "AWS Lambda",
        "VPC",
        "RDS",
        "DynamoDB",
        "ECS",
        "ECR",
        "IAM",
        "CloudWatch",
        "GuardDuty",
        "Secrets Manager",
        "Amazon Bedrock"
      ]
    },
    {
      category: "Infrastructure as Code (IaC)",
      level: "Advanced",
      items: [
        "Terraform",
        "Pulumi",
        "Infrastructure Provisioning",
        "Remote State Management",
        "DynamoDB State Locking",
        "CloudFront OAC"
      ]
    },
    {
      category: "DevOps & CI/CD",
      level: "Intermediate",
      items: [
        "GitHub Actions",
        "AWS CodePipeline",
        "AWS CodeBuild",
        "CI/CD Automation",
        "Continuous Delivery"
      ]
    },
    {
      category: "Cloud Security & FinOps",
      level: "Intermediate",
      items: [
        "Least-Privilege IAM",
        "GuardDuty",
        "Secrets Manager",
        "CloudWatch Logging & Billing Alerts",
        "S3 Lifecycle & Glacier",
        "Cloud Cost Optimization"
      ]
    },
    {
      category: "Cloud Architecture & Containers",
      level: "Intermediate",
      items: [
        "Three-Tier Architecture",
        "VPC Networking",
        "Docker",
        "Kubernetes (LFS158)",
        "ECS & ECR",
        "Serverless & Event-Driven Systems",
        "FFmpeg Media Pipelines"
      ]
    },
    {
      category: "Application & AI Integration",
      level: "Intermediate",
      items: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST APIs",
        "Amazon Bedrock",
        "RAG",
        "OpenSearch Serverless",
        "Amazon QuickSight"
      ]
    }
  ],

  education: [
    {
      school: "Miva Open University",
      degree: "Bachelor of Science (B.Sc.) in Information Technology — Upper Credit",
      location: "Yaba, Nigeria",
      period: "In Progress"
    },
    {
      school: "Lagos State Polytechnic",
      degree: "National Diploma (ND) in Computer Science — Upper Credit",
      location: "Ikorodu, Lagos",
      period: "2021 – 2024"
    }
  ],

  certifications: [
    {
      name: "Introduction to Kubernetes (LFS158)",
      issuer: "The Linux Foundation · ID: LF-b50jk1po1h",
      year: "May 2026"
    },
    { name: "AWS CodePipeline", issuer: "AWS Skill Builder", year: "2025" },
    { name: "AWS Three-Tier Web Application", issuer: "Udemy", year: "2025" },
    { name: "AWS CodeBuild", issuer: "AWS Skill Builder", year: "2025" },
    { name: "Amazon S3", issuer: "AWS Skill Builder", year: "2025" }
  ],

  languages: [
    { name: "English", level: "Fluent" },
    { name: "Yoruba", level: "Native" }
  ]
};
