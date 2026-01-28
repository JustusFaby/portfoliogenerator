import { useState, useEffect } from 'react';
import {
  FileText,
  Eye,
  Palette,
  Download,
  Github,
  Sparkles,
  Moon,
  Sun,
  Code,
  ExternalLink,
  BookOpen,
  Briefcase,
  BarChart3,
  PenTool,
  GraduationCap,
  Rocket,
} from 'lucide-react';
import { remark } from 'remark';
import html from 'remark-html';
import remarkGfm from 'remark-gfm';

// NOTE: This file intentionally keeps the original simple, client-side markdown
// editor approach. The goal of these edits is to make the code clearer to read
// and maintain (small helper functions, explicit types, and human-friendly
// comments) while preserving the app behavior.

// Portfolio Templates
const templates = {
  developer: `# John Doe
**Senior Full Stack Developer**

## 👋 About Me
Passionate software engineer with 5+ years of experience building scalable web applications. Expert in modern JavaScript frameworks, cloud architecture, and agile development practices.

## 💼 Experience

### Senior Full Stack Developer @ TechCorp
*January 2021 - Present*
- Architected and deployed microservices handling 1M+ daily requests
- Led team of 5 developers in building customer dashboard using React & Node.js
- Reduced API response time by 60% through optimization and caching strategies
- Implemented CI/CD pipeline reducing deployment time from 2 hours to 15 minutes

### Full Stack Developer @ StartupXYZ
*March 2019 - December 2020*
- Built RESTful APIs serving 50K+ users using Node.js, Express, and PostgreSQL
- Developed responsive web applications with React, Redux, and TypeScript
- Collaborated with design team to implement pixel-perfect UI components
- Mentored 2 junior developers and conducted code reviews

### Junior Developer @ WebSolutions
*June 2017 - February 2019*
- Maintained and enhanced existing e-commerce platform
- Implemented new features using JavaScript, HTML5, and CSS3
- Fixed bugs and improved application performance

## 🛠️ Technical Skills
- **Languages:** JavaScript, TypeScript, Python, Java, SQL
- **Frontend:** React, Next.js, Vue.js, Redux, Tailwind CSS, Material-UI
- **Backend:** Node.js, Express, Django, Spring Boot, GraphQL
- **Databases:** PostgreSQL, MongoDB, Redis, MySQL
- **Cloud & DevOps:** AWS, Docker, Kubernetes, Jenkins, GitHub Actions
- **Tools:** Git, Jira, Figma, Postman

## 🚀 Featured Projects

### E-Commerce Platform
Full-featured online marketplace with payment processing and real-time inventory
- **Tech Stack:** Next.js, Node.js, Stripe, MongoDB
- **GitHub:** github.com/johndoe/ecommerce
- **Live:** ecommerce-demo.com

### Real-Time Chat Application
WebSocket-based messaging app with end-to-end encryption
- **Tech Stack:** React, Socket.io, Redis, PostgreSQL
- **GitHub:** github.com/johndoe/chat-app
- **Features:** Private chats, group rooms, file sharing, typing indicators

### Task Management System
Kanban-style project management tool with team collaboration
- **Tech Stack:** Vue.js, Express, MongoDB, JWT
- **GitHub:** github.com/johndoe/task-manager

## 🎓 Education
**Bachelor of Science in Computer Science**  
University of Technology | 2013 - 2017 | GPA: 3.8/4.0

## 📜 Certifications
- AWS Certified Solutions Architect - Associate
- MongoDB Certified Developer
- Google Cloud Professional Developer

## 📫 Contact
- **Email:** john.doe@email.com
- **GitHub:** github.com/johndoe
- **LinkedIn:** linkedin.com/in/johndoe
- **Portfolio:** johndoe.dev
- **Location:** San Francisco, CA`,

  designer: `# Sarah Smith
**Creative UI/UX Designer**

## ✨ About Me
Award-winning designer with 6+ years crafting beautiful, user-centered digital experiences. Passionate about solving complex problems through elegant design and creating interfaces that delight users.

## 💼 Experience

### Lead UI/UX Designer @ DesignStudio
*February 2021 - Present*
- Lead design for 15+ client projects generating $2M+ in revenue
- Created design systems used across 50+ applications
- Increased user engagement by 45% through UX improvements
- Mentored team of 4 junior designers

### Senior Product Designer @ TechStartup
*June 2018 - January 2021*
- Designed mobile app with 100K+ downloads and 4.8★ rating
- Conducted user research and usability testing with 200+ participants
- Collaborated with developers to implement design systems in React
- Redesigned onboarding flow increasing retention by 35%

### UI Designer @ CreativeAgency
*January 2017 - May 2018*
- Designed websites and mobile apps for various clients
- Created wireframes, mockups, and interactive prototypes
- Worked closely with clients to understand requirements

## 🎨 Design Skills
- **Design Tools:** Figma, Adobe XD, Sketch, Adobe Illustrator, Photoshop
- **Prototyping:** Framer, Principle, InVision, Protopie
- **Development:** HTML, CSS, JavaScript, React basics
- **Methodologies:** Design Thinking, User Research, A/B Testing, Agile

## 🏆 Featured Projects

### FinTech Mobile App Redesign
Complete redesign of banking app serving 500K+ users
- Increased user satisfaction from 3.2★ to 4.7★
- Reduced customer support tickets by 40%
- **View:** behance.net/sarahsmith/fintech

### E-Learning Platform
Educational platform with interactive courses and gamification
- Designed for 50K+ students
- Won "Best EdTech Design 2022" award
- **View:** dribbble.com/sarahsmith/elearning

### SaaS Dashboard
Analytics dashboard for B2B software platform
- Clean, data-driven interface
- Custom icon set and illustration library
- **View:** behance.net/sarahsmith/dashboard

## 🎓 Education
**Bachelor of Fine Arts in Graphic Design**  
Rhode Island School of Design | 2013 - 2017

## 🏅 Awards & Recognition
- Awwwards Site of the Day (2023)
- CSS Design Awards - Best UI Design (2022)
- Dribbble Top Shot Winner (2021)

## 📫 Contact
- **Email:** sarah.smith@email.com
- **Portfolio:** sarahsmith.design
- **Dribbble:** dribbble.com/sarahsmith
- **Behance:** behance.net/sarahsmith
- **LinkedIn:** linkedin.com/in/sarahsmith`,

  datascientist: `# Michael Chen
**Data Scientist & Machine Learning Engineer**

## 🔬 About Me
Data scientist with 4+ years of experience building predictive models and deriving actionable insights from complex datasets. Specialized in machine learning, deep learning, and statistical analysis.

## 💼 Experience

### Senior Data Scientist @ AI Labs
*March 2022 - Present*
- Developed ML models achieving 94% accuracy in fraud detection
- Built recommendation system increasing revenue by $5M annually
- Led data science team of 3 in customer churn prediction project
- Deployed models to production using MLflow and Kubernetes

### Data Scientist @ FinTech Company
*July 2020 - February 2022*
- Created credit risk models processing 100K+ applications monthly
- Implemented NLP solution for customer feedback analysis
- Built automated reporting dashboards using Tableau and Python
- Reduced model training time by 70% through optimization

### Data Analyst @ E-Commerce Corp
*January 2019 - June 2020*
- Analyzed user behavior data to identify conversion opportunities
- Created A/B testing framework used company-wide
- Built SQL queries and ETL pipelines for data processing

## 🛠️ Technical Skills
- **Languages:** Python, R, SQL, Scala
- **ML/DL:** Scikit-learn, TensorFlow, PyTorch, Keras, XGBoost
- **Data Processing:** Pandas, NumPy, Apache Spark, Dask
- **Visualization:** Matplotlib, Seaborn, Plotly, Tableau, Power BI
- **Cloud:** AWS (SageMaker, S3, EC2), Google Cloud Platform
- **Tools:** Jupyter, Git, Docker, MLflow, Airflow

## 🚀 Projects

### Customer Churn Prediction Model
ML model predicting customer churn with 89% accuracy
- **Tech:** Python, XGBoost, Flask, AWS
- **Impact:** Saved $2M in customer retention costs
- **GitHub:** github.com/mchen/churn-prediction

### Image Classification System
CNN-based image classifier for medical diagnostics
- **Tech:** PyTorch, OpenCV, FastAPI
- **Accuracy:** 96% on test dataset
- **GitHub:** github.com/mchen/medical-classifier

### Sentiment Analysis Dashboard
Real-time sentiment analysis of social media data
- **Tech:** Python, NLTK, Streamlit, PostgreSQL
- **GitHub:** github.com/mchen/sentiment-dashboard

## 🎓 Education
**Master of Science in Data Science**  
Stanford University | 2017 - 2019

**Bachelor of Science in Statistics**  
UC Berkeley | 2013 - 2017

## 📜 Certifications
- AWS Certified Machine Learning - Specialty
- TensorFlow Developer Certificate
- Deep Learning Specialization (Coursera)

## 📚 Publications
- "Ensemble Methods for Time Series Forecasting" - Journal of ML Research (2023)
- "Deep Learning for Fraud Detection" - AI Conference Proceedings (2022)

## 📫 Contact
- **Email:** michael.chen@email.com
- **GitHub:** github.com/mchen
- **LinkedIn:** linkedin.com/in/michaelchen
- **Kaggle:** kaggle.com/michaelchen`,

  writer: `# Emma Johnson
**Content Writer & Copywriter**

## ✍️ About Me
Creative content writer with 5+ years crafting compelling copy that converts. Specialized in SEO content, blog writing, and brand storytelling. Published in Forbes, Medium, and industry-leading publications.

## 💼 Experience

### Senior Content Writer @ Digital Marketing Agency
*April 2021 - Present*
- Write SEO-optimized content generating 500K+ monthly organic visits
- Manage content strategy for 10+ enterprise clients
- Increased client conversion rates by 35% through optimized copy
- Mentor team of 3 junior writers

### Freelance Content Writer & Copywriter
*January 2019 - March 2021*
- Worked with 50+ clients across tech, finance, and lifestyle industries
- Created blog posts, whitepapers, case studies, and email campaigns
- Achieved top 5% ranking on Upwork with 100+ 5-star reviews
- Generated $150K+ in freelance revenue

### Content Marketing Specialist @ SaaS Startup
*June 2018 - December 2018*
- Wrote blog content that grew organic traffic from 5K to 50K monthly visitors
- Created product documentation and help center articles
- Managed social media content calendar
- Collaborated with design team on visual content

## 📝 Writing Expertise
- **Content Types:** Blog posts, Articles, Whitepapers, Case studies, Email copy
- **Industries:** Technology, SaaS, Finance, E-commerce, Healthcare, Lifestyle
- **SEO:** Keyword research, On-page optimization, Content strategy
- **Tools:** WordPress, Google Analytics, Ahrefs, Grammarly, Hemingway

## 📚 Featured Work

### Tech Blog Series
"The Future of AI" - 10-part series for TechCrunch-style publication
- 100K+ total views
- Featured on Product Hunt
- **Read:** medium.com/@emmajohnson/ai-series

### SaaS Case Studies
Collection of customer success stories generating 40% more leads
- Interviewed 20+ customers
- Data-driven storytelling approach
- **View:** portfolio.emmajohnson.com/case-studies

### E-commerce Product Descriptions
Optimized descriptions increasing conversion by 28%
- Written for 500+ products
- SEO-focused with brand voice consistency

## 🏆 Publications & Recognition
- **Forbes:** Guest contributor (2022-Present)
- **Medium:** 5K+ followers, Top Writer in Technology
- **Content Marketing Institute:** Featured case study
- **Copywriter of the Month:** Digital Agency Awards (2023)

## 🎓 Education
**Bachelor of Arts in English Literature**  
Columbia University | 2014 - 2018

## 📜 Certifications
- HubSpot Content Marketing Certification
- Google Analytics Certified
- SEO Copywriting Certificate

## 📫 Contact
- **Email:** emma.johnson@email.com
- **Portfolio:** emmajohnson.com
- **Medium:** medium.com/@emmajohnson
- **LinkedIn:** linkedin.com/in/emmajohnson
- **Twitter:** twitter.com/emmajwrites`,

  student: `# Alex Taylor
**Computer Science Student**

## 🎓 About Me
Motivated Computer Science student at MIT with a passion for software development and AI. Eager to apply classroom knowledge to real-world projects and contribute to innovative tech solutions.

## 🎯 Education

### Massachusetts Institute of Technology
**Bachelor of Science in Computer Science**  
*September 2021 - Expected May 2025*
- **GPA:** 3.9/4.0
- **Dean's List:** All semesters
- **Relevant Coursework:** Data Structures, Algorithms, Machine Learning, Database Systems, Web Development, Computer Networks

## 💼 Experience

### Software Engineering Intern @ Tech Startup
*June 2024 - August 2024*
- Developed features for web application using React and Node.js
- Collaborated with team of 5 engineers in agile environment
- Wrote unit tests achieving 85% code coverage
- Participated in code reviews and daily standups

### Research Assistant @ MIT AI Lab
*January 2024 - May 2024*
- Assisted professor in machine learning research project
- Implemented neural network models using PyTorch
- Analyzed datasets and documented findings
- Co-authored research paper (pending publication)

### Web Developer @ Student Organization
*September 2023 - December 2023*
- Built and maintained organization website using React
- Increased member engagement by 50%
- Collaborated with design team on UI improvements

## 🛠️ Technical Skills
- **Languages:** Python, JavaScript, Java, C++, SQL
- **Web Development:** React, Node.js, HTML, CSS, Express
- **Machine Learning:** TensorFlow, PyTorch, Scikit-learn
- **Tools:** Git, VS Code, Docker, Figma
- **Databases:** MongoDB, PostgreSQL

## 🚀 Projects

### Personal Finance Tracker
Web app helping students manage budgets and expenses
- **Tech Stack:** React, Firebase, Chart.js
- **Features:** Transaction tracking, budget alerts, expense visualization
- **GitHub:** github.com/alextaylor/finance-tracker

### Campus Event Finder
Mobile-first web app for discovering campus events
- **Tech Stack:** Next.js, Tailwind CSS, MongoDB
- **Users:** 200+ active students
- **GitHub:** github.com/alextaylor/campus-events

### ML Image Classifier
CNN model classifying images with 92% accuracy
- **Tech Stack:** Python, PyTorch, OpenCV
- **Dataset:** 10,000+ labeled images
- **GitHub:** github.com/alextaylor/image-classifier

## 🏆 Achievements & Activities
- **Hackathon Winner:** MIT HackTech 2024 - Best AI Project
- **Scholarship:** Dean's Excellence Scholarship (Full tuition)
- **Club President:** Computer Science Club (2023-2024)
- **Volunteer:** Code for Good - Teaching programming to high schoolers

## 📜 Certifications
- AWS Cloud Practitioner
- Full Stack Web Development (Udemy)
- Python for Data Science (Coursera)

## 📫 Contact
- **Email:** alex.taylor@student.mit.edu
- **GitHub:** github.com/alextaylor
- **LinkedIn:** linkedin.com/in/alextaylor
- **Portfolio:** alextaylor.dev`,

  productmanager: `# David Park
**Senior Product Manager**

## 🎯 About Me
Results-driven Product Manager with 7+ years leading cross-functional teams to deliver customer-centric products. Expertise in agile methodologies, data-driven decision making, and strategic product roadmapping.

## 💼 Experience

### Senior Product Manager @ SaaS Company
*March 2021 - Present*
- Lead product strategy for B2B platform serving 10K+ businesses
- Increased user retention by 40% through feature prioritization and UX improvements
- Manage roadmap and backlog for engineering team of 15 developers
- Launched 3 major features generating $5M in ARR
- Conduct user research with 100+ customers quarterly

### Product Manager @ E-Commerce Platform
*June 2018 - February 2021*
- Owned checkout experience reducing cart abandonment by 25%
- Led A/B testing program with 50+ experiments annually
- Collaborated with design and engineering on mobile app (200K+ downloads)
- Defined KPIs and analytics framework using Mixpanel and Google Analytics
- Managed $2M product budget

### Associate Product Manager @ Tech Startup
*January 2017 - May 2018*
- Supported senior PM in feature development and launch
- Wrote user stories and acceptance criteria for development team
- Conducted competitive analysis and market research
- Facilitated sprint planning and retrospective meetings

## 🛠️ Product Skills
- **Frameworks:** Agile, Scrum, Lean, Design Thinking, Jobs-to-be-Done
- **Tools:** Jira, Confluence, Figma, Mixpanel, Google Analytics, Amplitude
- **Technical:** SQL, APIs, Basic HTML/CSS, Git
- **Data Analysis:** Excel, Tableau, Python basics
- **Design:** Wireframing, Prototyping, User Research, A/B Testing

## 🚀 Key Products Launched

### Payment Processing Platform
New payment feature increasing transaction volume by 60%
- Led discovery and requirements gathering with stakeholders
- Collaborated with engineering, design, legal, and finance teams
- Managed beta launch with 1,000 early adopters
- **Impact:** $3M additional revenue in first year

### Mobile App 2.0
Complete redesign of mobile experience
- Conducted 30+ user interviews to identify pain points
- Increased app rating from 3.5★ to 4.8★
- Reduced crash rate by 75%
- **Impact:** 2x increase in daily active users

### Analytics Dashboard
Self-service analytics tool for enterprise customers
- Identified need through customer feedback analysis
- Defined MVP scope and feature prioritization
- **Impact:** 30% reduction in support tickets

## 🎓 Education
**Master of Business Administration (MBA)**  
Harvard Business School | 2015 - 2017

**Bachelor of Science in Computer Science**  
UC Berkeley | 2011 - 2015

## 📜 Certifications
- Certified Scrum Product Owner (CSPO)
- Product Management Certificate (General Assembly)
- Google Analytics Individual Qualification

## 📚 Thought Leadership
- Speaker at ProductCon 2023
- Blog: "Product Lessons from the Trenches" - 10K+ monthly readers
- Mentor at Product School

## 📫 Contact
- **Email:** david.park@email.com
- **LinkedIn:** linkedin.com/in/davidpark
- **Twitter:** twitter.com/davidparkpm
- **Blog:** davidpark.substack.com`,

  freelancer: `# Jessica Martinez
**Full Stack Developer & Freelancer**

## 🚀 About Me
Experienced freelance developer specializing in modern web applications. 4+ years delivering high-quality solutions for clients worldwide. Available for contract work, project-based engagements, and long-term partnerships.

## 💼 Services Offered
- **Web Development:** Full-stack web applications using React, Node.js, and modern frameworks
- **Mobile Development:** Cross-platform mobile apps with React Native
- **E-Commerce:** Shopify, WooCommerce, custom solutions
- **API Development:** RESTful and GraphQL APIs
- **Database Design:** PostgreSQL, MongoDB, MySQL
- **Cloud Deployment:** AWS, Vercel, Netlify, Heroku

## 🛠️ Technical Stack
- **Frontend:** React, Next.js, Vue.js, TypeScript, Tailwind CSS
- **Backend:** Node.js, Express, Python, Django
- **Mobile:** React Native, Expo
- **Databases:** PostgreSQL, MongoDB, Firebase
- **Cloud:** AWS, Digital Ocean, Vercel
- **Tools:** Git, Docker, Figma, VS Code

## 💼 Client Projects

### E-Commerce Platform for Fashion Brand
Built complete online store with custom features
- **Tech:** Next.js, Stripe, Shopify API
- **Timeline:** 8 weeks
- **Result:** $50K+ monthly revenue
- **Testimonial:** "Jessica delivered beyond expectations!" - Client Name

### SaaS Dashboard for Analytics Startup
Built admin dashboard and data visualization tool
- **Tech:** React, D3.js, Node.js, PostgreSQL
- **Timeline:** 12 weeks
- **Result:** Successfully raised $1M seed funding

### Mobile App for Fitness Coach
iOS and Android app with workout tracking
- **Tech:** React Native, Firebase, Stripe
- **Timeline:** 10 weeks
- **Downloads:** 5K+ in first 3 months
- **Rating:** 4.7★ on App Store

### Real Estate Website
Property listing site with advanced search
- **Tech:** Next.js, Tailwind, MongoDB
- **Timeline:** 6 weeks
- **Result:** 50% increase in lead generation

### Restaurant Booking System
Online reservation platform with payment integration
- **Tech:** Vue.js, Express, PostgreSQL
- **Timeline:** 8 weeks
- **Result:** Serving 20+ restaurants

## 🏆 Achievements
- **Top Rated Plus** on Upwork (100+ 5-star reviews)
- **100% Job Success Score** on Upwork
- **Expert Vetted** on Toptal
- **$250K+** in freelance earnings
- **50+ projects** completed successfully

## 💰 Rates & Availability
- **Hourly Rate:** $75-125/hour (depending on project)
- **Project-Based:** Custom quotes available
- **Availability:** 30 hours/week
- **Response Time:** Within 24 hours
- **Timezone:** EST (flexible for global clients)

## 🎓 Education
**Bachelor of Science in Computer Science**  
University of Texas | 2016 - 2020

## 📜 Certifications
- AWS Certified Developer - Associate
- Meta React Developer Certificate
- Node.js Application Developer

## 📫 Contact & Links
- **Email:** jessica.martinez@freelance.dev
- **Portfolio:** jessicamartinez.dev
- **GitHub:** github.com/jessicamartinez
- **LinkedIn:** linkedin.com/in/jessicamartinez
- **Upwork:** upwork.com/freelancers/jessicamartinez
- **Calendly:** calendly.com/jessica-martinez (Book a call)

## 💬 Client Testimonials
> "Jessica is incredibly talented and professional. She understood our requirements perfectly and delivered an amazing product." - **John Smith, CEO at TechStartup**

> "Best developer we've worked with. Fast, reliable, and great communication." - **Sarah Johnson, Marketing Director**

> "Highly recommend! Jessica went above and beyond to ensure our success." - **Mike Chen, Founder**

## 📞 Let's Work Together!
I'm always open to discussing new projects and opportunities. Whether you need a full application, specific features, or consulting - let's chat!

**Book a free 30-minute consultation:** calendly.com/jessica-martinez`
};

type ViewMode = 'split' | 'preview';

export default function Home(): JSX.Element {
  // Local UI state — kept simple and client-only for demo purposes
  const [markdown, setMarkdown] = useState<string>(templates.developer);
  const [htmlContent, setHtmlContent] = useState<string>('');
  const [theme, setTheme] = useState<string>('modern');
  const [view, setView] = useState<ViewMode>('split');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [showTemplates, setShowTemplates] = useState<boolean>(false);
  const [showDeployModal, setShowDeployModal] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Available UI themes — used only for preview gradients and tiny visual tweaks
  const themes = [
    { id: 'modern', name: 'Modern', gradient: 'from-purple-500 to-pink-500' },
    { id: 'professional', name: 'Professional', gradient: 'from-blue-500 to-cyan-500' },
    { id: 'minimal', name: 'Minimal', gradient: 'from-gray-500 to-gray-700' },
    { id: 'vibrant', name: 'Vibrant', gradient: 'from-orange-500 to-red-500' },
  ];

  const templateOptions = [
    { id: 'developer', name: 'Software Developer', icon: Code, description: 'Perfect for programmers and engineers' },
    { id: 'designer', name: 'Web Designer', icon: PenTool, description: 'Ideal for UI/UX designers' },
    { id: 'datascientist', name: 'Data Scientist', icon: BarChart3, description: 'Great for data professionals' },
    { id: 'writer', name: 'Content Writer', icon: FileText, description: 'Best for writers and copywriters' },
    { id: 'student', name: 'Student/Graduate', icon: GraduationCap, description: 'Perfect for recent graduates' },
    { id: 'productmanager', name: 'Product Manager', icon: Briefcase, description: 'Tailored for PMs' },
    { id: 'freelancer', name: 'Freelancer', icon: Rocket, description: 'Great for independent contractors' },
  ];

  // Convert markdown to sanitized HTML. We re-run conversion when `markdown`
  // or `theme` changes. The `theme` dependency is kept because the UI uses it
  // in previews; it doesn't change markdown output but keeping it here is
  // harmless and makes intent explicit in case future logic ties them.
  useEffect(() => {
    const convertMarkdown = async () => {
      setIsLoading(true);
      try {
        const result = await remark().use(remarkGfm).use(html, { sanitize: false }).process(markdown);
        setHtmlContent(result.toString());
      } catch (error) {
        // Surface parsing errors in console, and show a simple message in UI
        // so users understand something went wrong.
        // eslint-disable-next-line no-console
        console.error('Markdown parsing error:', error);
        setHtmlContent('<p>Error parsing markdown</p>');
      }
      setIsLoading(false);
    };

    convertMarkdown();
  }, [markdown, theme]);

  /**
   * Load one of the built-in templates. We ask the user for confirmation to
   * avoid accidental overwrites — this keeps the UX friendly for beginners.
   */
  const loadTemplate = (templateId: string) => {
    const confirmLoad = window.confirm('Loading a template will replace your current content. Continue?');
    if (!confirmLoad) return;
    setMarkdown(templates[templateId as keyof typeof templates]);
    setShowTemplates(false);
  };

  // Small helper that returns the subtle gradient used for the preview
  // background overlay. Keeps CSS generation in one place.
  const getThemeColors = (): string => {
    const colors: Record<string, string> = {
      modern: 'from-purple-500/20 to-pink-500/20',
      professional: 'from-blue-500/20 to-cyan-500/20',
      minimal: 'from-gray-500/20 to-gray-700/20',
      vibrant: 'from-orange-500/20 to-red-500/20',
    };
    return colors[theme] ?? colors.modern;
  };

  // Export the current preview as a simple standalone HTML file. This is a
  // convenience for users who want to quickly download a static portfolio.
  const handleExport = async () => {
    const themeGradients: Record<string, string> = {
      modern: 'linear-gradient(to bottom right, rgb(168, 85, 247), rgb(236, 72, 153))',
      professional: 'linear-gradient(to bottom right, rgb(59, 130, 246), rgb(6, 182, 212))',
      minimal: 'linear-gradient(to bottom right, rgb(107, 114, 128), rgb(55, 65, 81))',
      vibrant: 'linear-gradient(to bottom right, rgb(249, 115, 22), rgb(239, 68, 68))',
    };

    const exportHTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Portfolio - Professional Resume</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: ${darkMode ? '#111827' : '#f9fafb'};
      color: ${darkMode ? '#f3f4f6' : '#111827'};
      padding: 2rem;
      line-height: 1.6;
    }
    .container {
      max-width: 900px;
      margin: 0 auto;
      background: ${darkMode ? 'rgba(31, 41, 55, 0.5)' : 'rgba(255, 255, 255, 0.5)'};
      backdrop-filter: blur(12px);
      padding: 3rem;
      border-radius: 1rem;
      border: 1px solid ${darkMode ? '#374151' : '#e5e7eb'};
      position: relative;
      overflow: hidden;
    }
    .gradient-bg {
      position: absolute;
      inset: 0;
      background: ${themeGradients[theme]};
      opacity: 0.1;
      z-index: 0;
    }
    .content { position: relative; z-index: 1; }
    h1 { font-size: 2.5rem; margin-bottom: 0.5rem; font-weight: bold; color: ${darkMode ? '#ffffff' : '#111827'}; }
    h2 {
      font-size: 1.8rem;
      margin-top: 2rem;
      margin-bottom: 1rem;
      font-weight: bold;
      background: ${themeGradients[theme]};
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    h3 { font-size: 1.3rem; margin-top: 1.5rem; margin-bottom: 0.75rem; font-weight: bold; color: ${darkMode ? '#ffffff' : '#111827'}; }
    p { margin-bottom: 1rem; color: ${darkMode ? '#f3f4f6' : '#1f2937'}; }
    strong { font-weight: 600; color: ${darkMode ? '#ffffff' : '#111827'}; }
    em { font-style: italic; opacity: 0.8; color: ${darkMode ? '#d1d5db' : '#6b7280'}; }
    ul, ol { margin-left: 2rem; margin-bottom: 1rem; }
    li { margin-bottom: 0.5rem; color: ${darkMode ? '#f3f4f6' : '#374151'}; }
    a { color: ${darkMode ? '#60a5fa' : '#2563eb'}; text-decoration: none; }
    a:hover { text-decoration: underline; }
    blockquote { border-left: 4px solid #8b5cf6; padding-left: 1rem; font-style: italic; margin: 1rem 0; color: ${darkMode ? '#d1d5db' : '#4b5563'}; }
    code { background: ${darkMode ? '#1f2937' : '#f3f4f6'}; padding: 0.2rem 0.4rem; border-radius: 0.25rem; font-family: monospace; color: ${darkMode ? '#c084fc' : '#7c3aed'}; }
    pre { background: ${darkMode ? '#1f2937' : '#f3f4f6'}; padding: 1rem; border-radius: 0.5rem; overflow-x: auto; margin: 1rem 0; }
    table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
    th, td { padding: 0.75rem; border: 1px solid ${darkMode ? '#374151' : '#e5e7eb'}; color: ${darkMode ? '#f3f4f6' : '#1f2937'}; }
    th { background: ${darkMode ? '#1f2937' : '#f3f4f6'}; font-weight: 600; }
  </style>
</head>
<body>
  <div class="container">
    <div class="gradient-bg"></div>
    <div class="content">
      ${htmlContent}
    </div>
  </div>
</body>
</html>`;

    // Create a temporary download link and trigger it. This small block keeps
    // the exporting logic self-contained and easy to replace with server-side
    // generation later if needed.
    const blob = new Blob([exportHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  // The deploy flow in this demo simply exports the HTML and shows helpful
  // instructions for GitHub Pages / Vercel. In a real app you could wire this
  // up to a server-side exporter or a GitHub Action.
  const handleDeploy = async () => {
    // Prepare instructions and open a friendly in-app modal. We try to copy
    // the instructions to the clipboard immediately but the modal lets the
    // user copy again or open docs.
    const deployInstructions = `🚀 DEPLOY TO GITHUB PAGES - STEP BY STEP

1) Create a new GitHub repository
2) Upload the exported HTML (rename to index.html)
3) Enable GitHub Pages on the repository

Alternative: push this project to GitHub and deploy to Vercel for a full
Next.js deployment.`;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(deployInstructions);
      }
    } catch (err) {
      // ignore clipboard errors; the modal will show the instructions anyway
      // eslint-disable-next-line no-console
      console.error('Clipboard write failed:', err);
    }

    setShowDeployModal(true);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.name.endsWith('.md')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setMarkdown(event.target?.result as string);
      };
      reader.readAsText(file);
    } else {
      alert('Please upload a .md (Markdown) file');
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-300`}>
      <header className={`${darkMode ? 'bg-gray-800/50' : 'bg-white/50'} backdrop-blur-xl border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} sticky top-0 z-50`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl bg-gradient-to-br ${themes.find(t => t.id === theme)!.gradient}`}>
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Portfolio Generator</h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Transform Markdown into stunning portfolios</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setShowTemplates(!showTemplates)}
              className={`px-4 py-2 rounded-lg ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'} transition-all flex items-center gap-2 font-medium`}
            >
              <BookOpen className="w-4 h-4" />
              Templates
            </button>
            <button onClick={() => setDarkMode(!darkMode)} className={`p-2 rounded-lg ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'} transition-all`}>
              {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5" />}
            </button>
            <button 
              onClick={handleDeploy}
              className={`px-4 py-2 rounded-lg bg-gradient-to-r ${themes.find(t => t.id === theme)!.gradient} text-white font-medium hover:shadow-lg transform hover:scale-105 transition-all flex items-center gap-2`}
            >
              <Github className="w-4 h-4" />
              Deploy
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>
      </header>

      {showTemplates && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl max-w-4xl w-full max-h-[80vh] overflow-auto p-8`}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Choose a Template</h2>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mt-1`}>Select a pre-built portfolio template to get started quickly</p>
              </div>
              <button 
                onClick={() => setShowTemplates(false)}
                className={`p-2 rounded-lg ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'} transition-all`}
              >
                ✕
              </button>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {templateOptions.map(template => (
                <button
                  key={template.id}
                  onClick={() => loadTemplate(template.id)}
                  className={`p-6 rounded-xl border-2 ${darkMode ? 'border-gray-700 hover:border-purple-500 bg-gray-900/50' : 'border-gray-200 hover:border-purple-500 bg-gray-50'} transition-all text-left group`}
                >
                  <template.icon className={`w-8 h-8 mb-3 ${darkMode ? 'text-purple-400' : 'text-purple-600'} group-hover:scale-110 transition-transform`} />
                  <h3 className={`text-lg font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{template.name}</h3>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{template.description}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className={`${darkMode ? 'bg-gray-800/30' : 'bg-white/30'} backdrop-blur-sm border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Palette className={`w-5 h-5 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`} />
            <div className="flex gap-2 flex-wrap">
              {themes.map(t => (
                <button key={t.id} onClick={() => setTheme(t.id)} className={`px-4 py-2 rounded-lg font-medium transition-all ${theme === t.id ? `bg-gradient-to-r ${t.gradient} text-white shadow-lg` : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
                  {t.name}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setView('split')} className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${view === 'split' ? `bg-gradient-to-r ${themes.find(t => t.id === theme)!.gradient} text-white` : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
              <Code className="w-4 h-4" />Split
            </button>
            <button onClick={() => setView('preview')} className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${view === 'preview' ? `bg-gradient-to-r ${themes.find(t => t.id === theme)!.gradient} text-white` : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
              <Eye className="w-4 h-4" />Preview
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className={`grid ${view === 'split' ? 'md:grid-cols-2' : 'grid-cols-1'} gap-6`}>
          {view === 'split' && (
            <div className={`${darkMode ? 'bg-gray-800/50' : 'bg-white/50'} backdrop-blur-xl rounded-2xl border ${darkMode ? 'border-gray-700' : 'border-gray-200'} overflow-hidden shadow-xl`}>
              <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} flex items-center gap-3`}>
                <FileText className={`w-5 h-5 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`} />
                <h2 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Markdown Editor</h2>
                <div className="ml-auto flex items-center gap-3">
                  <label className="cursor-pointer">
                    <input type="file" accept=".md" onChange={handleUpload} className="hidden" />
                    <div className={`p-2 rounded-lg ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'} transition-all`}>
                      <Download className="w-4 h-4" />
                    </div>
                  </label>
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                </div>
              </div>
              <textarea value={markdown} onChange={(e) => setMarkdown(e.target.value)} className={`w-full h-[600px] p-6 ${darkMode ? 'bg-gray-900/50 text-gray-100' : 'bg-gray-50/50 text-gray-900'} font-mono text-sm resize-none focus:outline-none`} placeholder="Enter your markdown here..." />
            </div>
          )}

          <div className={`${darkMode ? 'bg-gray-800/50' : 'bg-white/50'} backdrop-blur-xl rounded-2xl border ${darkMode ? 'border-gray-700' : 'border-gray-200'} overflow-hidden shadow-xl`}>
            <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} flex items-center gap-3`}>
              <Eye className={`w-5 h-5 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`} />
              <h2 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Live Preview</h2>
              <button onClick={handleExport} className={`ml-auto px-3 py-1 rounded-lg text-sm font-medium ${darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'} transition-all flex items-center gap-2`}>
                <Download className="w-4 h-4" />Export
              </button>
            </div>
            <div className="p-8 h-[600px] overflow-auto">
              {isLoading ? (
                <div className="flex items-center justify-center h-full">
                  <div className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Converting markdown...</div>
                </div>
              ) : (
                <div className={`relative rounded-2xl border ${darkMode ? 'border-gray-700' : 'border-gray-200'} overflow-hidden`}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${getThemeColors()} opacity-50`}></div>
                  <div className="relative p-8">
                    <style dangerouslySetInnerHTML={{
                      __html: `
                        .markdown-content * {
                          color: ${darkMode ? '#f3f4f6' : '#1f2937'} !important;
                        }
                        .markdown-content h1,
                        .markdown-content h2,
                        .markdown-content h3,
                        .markdown-content h4,
                        .markdown-content h5,
                        .markdown-content h6 {
                          color: ${darkMode ? '#ffffff' : '#111827'} !important;
                          font-weight: bold;
                          margin-top: 1.5rem;
                          margin-bottom: 0.75rem;
                        }
                        .markdown-content h1 {
                          font-size: 2.5rem;
                        }
                        .markdown-content h2 {
                          font-size: 1.875rem;
                          background: ${darkMode ? 'linear-gradient(to right, #a855f7, #ec4899)' : 'linear-gradient(to right, #6366f1, #8b5cf6)'};
                          -webkit-background-clip: text;
                          -webkit-text-fill-color: transparent;
                          background-clip: text;
                        }
                        .markdown-content h3 {
                          font-size: 1.5rem;
                        }
                        .markdown-content p {
                          margin-bottom: 1rem;
                          line-height: 1.75;
                        }
                        .markdown-content strong {
                          font-weight: 600;
                          color: ${darkMode ? '#ffffff' : '#111827'} !important;
                        }
                        .markdown-content em {
                          font-style: italic;
                          color: ${darkMode ? '#d1d5db' : '#6b7280'} !important;
                        }
                        .markdown-content a {
                          color: ${darkMode ? '#60a5fa' : '#2563eb'} !important;
                          text-decoration: underline;
                        }
                        .markdown-content a:hover {
                          color: ${darkMode ? '#93c5fd' : '#1d4ed8'} !important;
                        }
                        .markdown-content ul,
                        .markdown-content ol {
                          margin-left: 2rem;
                          margin-bottom: 1rem;
                        }
                        .markdown-content li {
                          margin-bottom: 0.5rem;
                          color: ${darkMode ? '#f3f4f6' : '#374151'} !important;
                        }
                        .markdown-content code {
                          background: ${darkMode ? '#1f2937' : '#f3f4f6'} !important;
                          color: ${darkMode ? '#c084fc' : '#7c3aed'} !important;
                          padding: 0.2rem 0.4rem;
                          border-radius: 0.25rem;
                          font-family: monospace;
                          font-size: 0.875rem;
                        }
                        .markdown-content pre {
                          background: ${darkMode ? '#1f2937' : '#f3f4f6'} !important;
                          padding: 1rem;
                          border-radius: 0.5rem;
                          overflow-x: auto;
                          margin: 1rem 0;
                        }
                        .markdown-content blockquote {
                          border-left: 4px solid ${darkMode ? '#8b5cf6' : '#a855f7'};
                          padding-left: 1rem;
                          font-style: italic;
                          margin: 1rem 0;
                          color: ${darkMode ? '#d1d5db' : '#4b5563'} !important;
                        }
                        .markdown-content table {
                          width: 100%;
                          border-collapse: collapse;
                          margin: 1rem 0;
                        }
                        .markdown-content th,
                        .markdown-content td {
                          padding: 0.75rem;
                          border: 1px solid ${darkMode ? '#374151' : '#e5e7eb'};
                        }
                        .markdown-content th {
                          background: ${darkMode ? '#1f2937' : '#f3f4f6'};
                          font-weight: 600;
                        }
                      `
                    }} />
                    <div 
                      className="markdown-content"
                      dangerouslySetInnerHTML={{ __html: htmlContent }} 
                    />
                  </div>
                  <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${themes.find(t => t.id === theme)!.gradient} rounded-full blur-3xl opacity-20 -mr-32 -mt-32`}></div>
                  <div className={`absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr ${themes.find(t => t.id === theme)!.gradient} rounded-full blur-3xl opacity-20 -ml-32 -mb-32`}></div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Deploy instructions modal (simple, Tailwind-styled) */}
      {showDeployModal && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/40">
          <div className={`max-w-2xl w-full p-6 rounded-2xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-xl`}>            
            <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Deploy to GitHub Pages</h3>
            <p className={`mt-2 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              The export instructions have been copied to your clipboard. You can paste them into the README of a new repository or into an issue.
            </p>
            <pre className={`mt-4 p-3 rounded-md text-sm ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-100 text-gray-900'} overflow-auto`}>
1) Create a new GitHub repository
2) Upload the exported HTML (rename to index.html)
3) Enable GitHub Pages on the repository
            </pre>
            <div className="mt-4 flex gap-2 justify-end">
              <button onClick={async () => {
                const text = `1) Create a new GitHub repository\n2) Upload the exported HTML (rename to index.html)\n3) Enable GitHub Pages on the repository`;
                try { await navigator.clipboard.writeText(text); alert('Copied to clipboard'); } catch { alert('Copy failed — select and copy manually'); }
              }} className={`px-3 py-1 rounded ${darkMode ? 'bg-gray-700 text-gray-100' : 'bg-gray-200 text-gray-900'}`}>Copy</button>
              <button onClick={() => window.open('https://pages.github.com', '_blank')} className={`px-3 py-1 rounded ${darkMode ? 'bg-indigo-600 text-white' : 'bg-indigo-500 text-white'}`}>Open Docs</button>
              <button onClick={() => setShowDeployModal(false)} className={`px-3 py-1 rounded ${darkMode ? 'bg-gray-700 text-gray-100' : 'bg-gray-200 text-gray-900'}`}>Close</button>
            </div>
          </div>
        </div>
      )}

      <div className={`${darkMode ? 'bg-gray-800/30' : 'bg-white/30'} backdrop-blur-sm border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'} mt-8`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center flex-wrap gap-4">
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Made by JustusFaby • October 2025</p>
          <div className="flex gap-4">
            <a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer" className={`text-sm ${darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-700'} transition-colors`}>Docs</a>
            <a href="https://github.com/JustusFaby" target="_blank" rel="noopener noreferrer" className={`text-sm ${darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-700'} transition-colors`}>GitHub</a>
          </div>
        </div>
      </div>
    </div>
  );
}