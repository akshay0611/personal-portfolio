import { ProjectProps } from 'utils/developerStory';
import postmanImg from '../../../public/images/project/postman.png';
import portfolioImg from '../../../public/images/project/portfolio-logo.jpg';
import finPulseImg from '../../../public/images/project/finpulse.png';
import healwellImg from '../../../public/images/project/healwell.png';
import imprintwordsImg from '../../../public/images/project/imprintwords.png';
import tanjoreCoffeeImg from '../../../public/images/project/tanjorecoffee.png';
import finTrackImg from '../../../public/images/project/fintrack.png';
import mbtImg from '../../../public/images/project/mbt.webp';
import greenlineImg from '../../../public/images/project/greenline.webp';
import khajaMobilesImg from '../../../public/images/project/khajamobiles.webp';
import eduLinkUpImg from '../../../public/images/project/edulinkup.webp';
import dRajeshImg from '../../../public/images/project/d-rajesh-productions-logo.png';
import gadgetWorldImg from '../../../public/images/project/gadgetworld-logo.jpg';
import ganeshSweetsImg from '../../../public/images/project/ganesh-sweets-logo.png';
import mrServicesImg from '../../../public/images/project/mr-services-logo.webp';
import finbankImg from '../../../public/images/project/finbank/logo.svg';
// import mzoneImg from '../../../public/images/project/mzone.webp';
export const allProjects: { [key: string]: ProjectProps } = {


	aiTextSummarizer: {
		fromDate: 'Nov 2024',
		toDate: 'Nov 2024',
		projectName: 'AI Text Summarizer App',
		orgName: 'Personal Project',
		imageURL: postmanImg,
		featured: true,
		description: `
Engineered a high-performance text summarization engine by orchestrating asynchronous communication between Node.js and the Hugging Face Inference API. Designed a robust middleware layer to handle API rate limits and optimize payload processing, ensuring sub-second latency for large text blocks.

![](https://private-user-images.githubusercontent.com/82256067/390232194-edab3728-ccef-4099-b0c2-d87078e57d8c.png?jwt=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3MzI2NzUzNjgsIm5iZiI6MTczMjY3NTA2OCwicGF0aCI6Ii84MjI1NjA2Ny8zOTAyMzIxOTQtZWRhYjM3MjgtY2NlZi00MDk5LWIwYzItZDg3MDc4ZTU3ZDhjLnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNDExMjclMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjQxMTI3VDAyMzc0OFomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTc3ODM1OWQxMjVmZDFlMzYxYjAyNjhhZWVlOTBhMTU0ODAxMzVlNTVlMGQzMDBjZWFhMTI2ZjcxMDA4ZGJjMjAmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0In0.ysPdIiU9agr5oAcwmaruu4TiPiliGUMU-5uiFlsR7mU)

### Architectural Highlights:
- **API Orchestration**: Built using **Node.js** and **Postman** to manage complex inference requests.
- **Model Integration**: Implemented seamless connections to the **Hugging Face Inference API** for real-time NLP processing.
- **Performance Optimization**: Tuned request payloads to minimize latency and improve responsiveness.

This project demonstrates proficiency in **backend integration**, **API lifecycle management**, and **AI model deployment**.
        `,
		repoUrl: 'https://github.com/akshay0611/AI-Text-Summarizer',
		viewUrl: 'https://replit.com/@AkshayKumar189/AI-Text-Summarizer-App',
		techStack: ['skill_nodejs', 'skill_postmantoolusage'],
	},

	portfolioWebsite: {
		fromDate: 'Nov 2024',
		toDate: 'Nov 2024',
		projectName: 'Personal Portfolio Website',
		orgName: 'Personal Project',
		imageURL: portfolioImg,
		featured: true,
		description: `
Architected a high-performance personal brand platform using Next.js and Static Site Generation (SSG). Implemented advanced SEO strategies including dynamic metadata generation and semantic HTML structure, resulting in perfect Lighthouse performance scores.

![](https://raw.githubusercontent.com/akshay0611/personal-portfolio/refs/heads/main/public/images/banner.webp) 

### Architectural Highlights:
- **Performance Engineering**: Leveraged **Next.js** SSG for sub-second page loads and optimal Core Web Vitals.
- **Type Safety**: Enforced strict **TypeScript** typing to prevent runtime errors and ensure codebase scalability.
- **Component Design**: modularized UI elements using **TailwindCSS** for maintainable, utility-first styling.
- **Infrastructure**: Automated CI/CD pipelines via **Netlify** for atomic deployments and instant cache invalidation.

This project represents a standard for **modern web architecture**, emphasizing performance, accessibility, and clean code principles.
		`,
		repoUrl: 'https://github.com/akshay0611/personal-portfolio',
		viewUrl: 'https://connectwithakshay.netlify.app',
		techStack: ['skill_nextjs', 'skill_tailwindcss', 'skill_typescript'],
	},

	finPulse: {
		fromDate: 'Dec 2024',
		toDate: 'Dec 2024',
		projectName: 'FinPulse',
		orgName: 'Personal Project',
		imageURL: finPulseImg,
		featured: true,
		description: `
Developed a centralized financial intelligence platform aggregating real-time data from disparate sources via a resilient MongoDB Atlas backend. Designed complex aggregation pipelines to deliver instant insights on government schemes and market trends.

![](https://raw.githubusercontent.com/akshay0611/FinPulse/main/frontend/src/assets/Finpulsebanner.png) 

### Architectural Highlights:
- **Data Aggregation**: Built robust pipelines in **MongoDB Atlas** to ingest and serve high-volume financial data.
- **Full-Stack Performance**: Optimized **React** and **Node.js** interaction to ensure smooth data hydration and rendering.
- **Localization**: Implemented dynamic content localization to support multi-language accessibility.
- **Interactive Logic**: Encapsulated complex financial calculations in reusable logic hooks for consistency.

This project showcases expertise in **data-intensive applications**, **backend architecture**, and **user-centric system design**.
		`,
		repoUrl: 'https://github.com/akshay0611/FinPulse',
		viewUrl: 'https://fin-pulse.vercel.app/',
		techStack: ['skill_reactjs', 'skill_typescript', 'skill_tailwindcss', 'skill_nodejs', 'skill_expressjs', 'skill_mongodb'],
	},


	imprintWords: {
		fromDate: 'Jan 2025',
		toDate: 'Jan 2025',
		projectName: 'ImprintWords',
		orgName: 'Personal Project',
		imageURL: imprintwordsImg,
		featured: true,
		description: `
Built an interactive design tool enabling real-time text visualization on the browser. Leveraged React's state management to handle complex user inputs for font rendering and layout adjustments instantaneously.

![](https://raw.githubusercontent.com/akshay0611/ImprintWords/main/src/assets/Imprintwords.png) 

### Architectural Highlights:
- **State Management**: Optimized React state updates to handle real-time canvas-style manipulation without render lag.
- **Asset Optimization**: Configured **Vite** build pipelines to serve assets efficiently, ensuring instant interactive capabilities.
- **Component Abstraction**: Created highly reusable design components to facilitate rapid template expansion.

This project demonstrates core competencies in **interactive frontend engineering** and **client-side performance optimization**.
	`,
		repoUrl: 'https://github.com/akshay0611/ImprintWords',
		viewUrl: 'https://imprint-words.vercel.app/',
		techStack: ['skill_reactjs', 'skill_tailwindcss', 'skill_vite', 'skill_vercel'],
	},

	healWell: {
		fromDate: 'Jan 2025',
		toDate: 'Jan 2025',
		projectName: 'HealWell',
		orgName: 'Personal Project',
		imageURL: healwellImg,
		featured: true,
		description: `
Designed a scalable hospital management ecosystem with a focus on data privacy and role-based access control (RBAC). Architected RESTful API routes in Next.js to decouple frontend logic from backend data services, ensuring secure handling of sensitive patient records.

![](https://raw.githubusercontent.com/akshay0611/HealWell/main/public/images/Healwell.png) 

### Architectural Highlights:
- **Role-Based Security**: Implemented secure access patterns for Admin vs. Patient data visibility.
- **API Architecture**: Developed modular **Next.js API routes** to handle appointments and volunteer management securely.
- **Integration**: Orchestrated **OAuth2** flows for secure email automation and communication.
- **Scalable Data Model**: Designed a flexible **MongoDB** schema to accommodate evolving healthcare service requirements.

This project exemplifies expertise in **secure systems architecture**, **REST API design**, and **full-stack application lifecycle**.
	`,
		repoUrl: 'https://github.com/akshay0611/HealWell',
		viewUrl: 'https://heal-well-brown.vercel.app/',
		techStack: ['skill_nextjs', 'skill_tailwindcss', 'skill_shadcn', 'skill_nodejs', 'skill_mongodb', 'skill_vercel'],
	},

	tanjoreDegreeCoffee: {
		fromDate: 'Mar 2025',
		toDate: 'Mar 2025',
		projectName: 'Tanjore Degree Coffee',
		orgName: 'Personal Project',
		imageURL: tanjoreCoffeeImg,
		featured: true,
		description: `
Architected a full-stack e-commerce solution with a focus on transactional integrity and session management using Supabase. Implemented row-level security (RLS) policies to protect user data and designed a normalized database schema to handle order history and inventory tracking efficiently.

![](https://raw.githubusercontent.com/akshay0611/Tanjore-Degree-Coffee/main/public/images/tanjore-coffee.png)  

### Architectural Highlights:
- **Database Security**: Enforced **Supabase RLS policies** to isolate user data and ensure privacy compliance.
- **Transactional Logic**: Designed robust order processing flows ensuring data consistency across inventory and sales.
- **Frontend-Backend Sync**: Utilized **Next.js** for seamless server-side rendering of product catalogs.
- **Modern Styling Architecture**: Implemented **ShadCN** with **Tailwind** for a standardized, accessible design system.

This project showcases expertise in **secure e-commerce architecture**, **database normalization**, and **reliable state management**.
	`,
		repoUrl: 'https://github.com/akshay0611/tanjore-degree-coffee',
		viewUrl: 'https://tanjore-degree-coffee.vercel.app/',
		techStack: ['skill_nextjs', 'skill_typescript', 'skill_supabase', 'skill_tailwindcss', 'skill_shadcn', 'skill_vercel'],
	},

	finTrack: {
		fromDate: 'Mar 2025',
		toDate: 'Mar 2025',
		projectName: 'FinTrack',
		orgName: 'Personal Project',
		imageURL: finTrackImg,
		featured: true,
		description: `
Engineered a comprehensive financial analytics dashboard featuring real-time data visualization. Utilized Supabase for secure, real-time state synchronization across devices. Implemented optimized re-rendering strategies in React to handle large datasets within interactive charts without UI lag.

![](https://raw.githubusercontent.com/akshay0611/fintrack/main/fintrack.png)  

### Architectural Highlights:
- **Real-Time Sync**: Levarging **Supabase** subscriptions for instant data propagation across client sessions.
- **Visualization Performance**: Integrated **Framer Motion** and optimized charting libraries for fluid, 60fps data interactions.
- **Scalable Component Pattern**: Built a library of decoupled UI components in **Next.js** to accelerate feature development.
- **Data Integrity**: Enforced strict validation rules at the database level to ensure reliable financial calculations.

This project showcases ability to build **high-fidelity analytics dashboards**, handling **complex state** and **real-time data streams** effectively.
	`,
		repoUrl: 'https://github.com/akshay0611/fintrack',
		viewUrl: 'https://fintrack-9kbj.vercel.app/',
		techStack: ['skill_nextjs', 'skill_tailwindcss', 'skill_shadcn', 'skill_typescript', 'skill_supabase', 'skill_framer_motion', 'skill_vercel'],
	},

mbtInstitute: {
	fromDate: 'Jun 2026',
	toDate: 'Jun 2026',
	projectName: 'MBT Mobile Best Training Institute',
	orgName: 'Tensorik Technologies • Client: Mr. Murthy & Mr. Bujji',
	imageURL: mbtImg,
	featured: true,
	description: `
Client Project · Tensorik Technologies

Designed and developed the official digital platform for MBT Mobile Best Training Institute, a Vijayawada-based mobile repair training institute specializing in Android and iPhone repair, hardware/software troubleshooting, chip-level diagnostics, IC-level repair, and practical hands-on training.

The platform presents MBT's training programs, course information, student success stories, batch galleries, training facilities, and enquiry/admission workflows through a modern, responsive web experience.

![](/images/project/mbt-showcase.webp)

### Key Features:
- **Course Discovery**: Structured presentation of MBT's fresher and advanced chip-level repair training programs with detailed course information.
- **Student Success**: Dynamic student testimonials supporting text and video-based reviews with database-driven content management.
- **Batch Gallery**: Interactive galleries showcasing training batches and institute activities with structured image metadata.
- **Lead Generation**: WhatsApp integration, consultation booking, and contact workflows designed to streamline student enquiries.
- **Batch Availability**: Upcoming batch information with countdown and seat availability presentation.

### Architectural Highlights:
- **Admin Panel**: Role-based administration with Supabase Auth for managing courses, testimonials, gallery content, and enquiries.
- **Database**: Structured Supabase PostgreSQL schema supporting training programs, profiles, contact submissions, reviews, video testimonials, and gallery content.
- **Access Control**: Protected administrative routes with authentication and role-based authorization.
- **Validation**: Zod-based form validation for reliable data handling and input integrity.
- **Performance & UX**: Responsive architecture with optimized content delivery, animations, and interactive UI components.

This project demonstrates expertise in **client-facing digital product development**, **admin-driven content platforms**, and **secure role-based web architecture**.
		`,
	viewUrl: 'https://mbtinstitute.in/',
		techStack: [
			'skill_nextjs',
			'skill_reactjs',
			'skill_tailwindcss',
			'skill_typescript',
			'skill_supabase',
			'skill_framer_motion'
		],
},

	greenlineTravels: {
	fromDate: 'Jun 2026',
	toDate: 'Jul 2026',
	projectName: 'GreenLine Car Travels',
	orgName: 'Tensorik Technologies • Client: Mr. Nagendra',
	imageURL: greenlineImg,
	logoFit: 'contain',
	featured: true,
	description: `
Client Project · Tensorik Technologies

Designed and developed the digital platform for GreenLine Car Travels, a transportation and car rental service operating across Andhra Pradesh and Telangana. The platform provides customers with a structured way to explore vehicle categories, review fleet options, discover tour packages, view tariffs, and initiate booking enquiries through a modern, responsive web experience.

![](/images/project/greenline-showcase.webp)

### Key Features:
- **Fleet Discovery**: Structured presentation of multiple vehicle categories with pricing, specifications, and service information.
- **Tour Packages**: Dedicated travel packages with itineraries, destinations, pricing, and journey details.
- **Booking Workflow**: Multi-step enquiry flow supporting vehicle selection, pickup/drop locations, travel dates, and customer details.
- **Travel Content**: CMS-driven travel content and blog experiences for destination information and route guides.
- **Service Discovery**: Clear presentation of rental services, tariffs, testimonials, and travel offerings to support customer conversion.

### Architectural Highlights:
- **Backend**: Supabase PostgreSQL powering fleet, packages, bookings, testimonials, and content data.
- **Content Management**: TipTap-based rich text editing for structured travel and blog content.
- **Security**: Server-side HTML sanitization for user-generated and CMS-managed content.
- **Performance**: Next.js server-side capabilities and optimized font loading for improved web performance.
- **User Experience**: Framer Motion-powered interactions and responsive layouts across desktop and mobile devices.

This project demonstrates expertise in **service-based business platforms**, **booking-oriented workflows**, and **CMS-driven web architecture**.
		`,
	viewUrl: 'https://greenlinecartravels.com/',
		techStack: [
			'skill_nextjs',
			'skill_reactjs',
			'skill_tailwindcss',
			'skill_typescript',
			'skill_supabase',
			'skill_framer_motion'
		],
	},

	khajaMobiles: {
	fromDate: 'Jun 2026',
	toDate: 'Jul 2026',
	projectName: 'Khaja Mobiles',
	orgName: 'Tensorik Technologies • Client: Mr. Khaja',
	imageURL: khajaMobilesImg,
	logoFit: 'contain',
	featured: true,
	description: `
Client Project · Tensorik Technologies

Designed and developed a B2B e-commerce and service platform for Khaja Mobiles, a Vijayawada-based mobile accessories wholesaler and professional repair service provider. The platform brings wholesale purchasing, product discovery, bulk ordering, repair services, inventory management, and online payments into a unified digital experience.

![](/images/project/khajamobiles-showcase.webp)

### Key Features:
- **Wholesale Commerce**: Tiered pricing and bulk ordering workflows designed for distributor and business customers.
- **Product Catalog**: Large mobile accessories catalog with brand filtering, product details, pricing, and inventory visibility.
- **Repair Services**: Structured repair service categories with transparent pricing and warranty information.
- **Order Management**: Customer ordering workflows with payment integration and order tracking.
- **Admin Dashboard**: Centralized management for products, orders, inventory, repair services, and operational data.
- **Authentication**: Secure email/password and Google authentication with role-based access control.

### Architectural Highlights:
- **Database**: Supabase PostgreSQL with 25+ structured tables, Row Level Security policies, and RPC functions for controlled data access.
- **Payments**: Razorpay integration supporting secure online payment workflows.
- **Content Management**: TipTap-based rich text editing for product and service content.
- **Validation**: Zod schemas for type-safe validation across application workflows.
- **Design System**: Tailwind CSS with reusable design tokens and responsive components for consistent UI.
- **Security**: Database-level access control and authenticated workflows designed around customer and administrative roles.

This project demonstrates expertise in **B2B e-commerce architecture**, **payment integration**, **inventory workflows**, and **role-based business platforms**.
		`,
	viewUrl: 'https://khajamobiles.com/',
		techStack: [
			'skill_nextjs',
			'skill_reactjs',
			'skill_tailwindcss',
			'skill_typescript',
			'skill_supabase',
			'skill_framer_motion'
		],
	},

	mbtLearningApp: {
		fromDate: 'Jul 2026',
		toDate: 'Oct 2026',
		projectName: 'MBT Institute LMS — Mobile Learning Platform',
		orgName: 'Tensorik Technologies • Client: MBT Institute',
		imageURL: mbtImg,
		featured: true,
		description: `
Client Project · Tensorik Technologies — Shipped to Google Play (com.tensorik.mbt_lms, Education, v1.0.1+2, updated Oct 7, 2026)

Built a production LMS monorepo spanning 3 deployables: Flutter learner app, NestJS API, Next.js admin — serving live classes, recordings, course commerce, certificates, and device-locked content protection.

![](/images/project/mbtapp-showcase.webp)

### Key Features:
- **Live-class pipeline**: Zoom OAuth + scheduled sessions, daily schedule view, deep-linked player, auto-published recordings with chaptered playback (video_player/chewie/youtube_player_iframe).
- **Commerce engine**: Course store with free previews, cart + grouped checkout, dual Razorpay tracks (Hardware vs Software keys), server-validated coupons scoped per-track to help limit cross-category misuse, invoices per purchase.
- **Content protection**: Single-active-device binding via device fingerprint + secure storage, admin-approved transfer requests, no-screenshot flag, verified OTP/Google sessions tied to phone number.
- **Learner system**: Dashboard, My Learning grid, Continue Watching, expiring-course alerts, global search (courses/recordings/teachers), wishlist, notes, certificates, notification center with per-category preferences.
- **Admin console**: Course/syllabus/resource/renewal-plan CRUD, live-class scheduling, coupon/payment/billing reconciliation, device-request approvals, support-ticket triage, role-based Supabase Auth + Zod validation.

### Architectural Highlights:
- **Mobile (Flutter 3.11/Dart)**: go_router navigation, 30 services/providers, Supabase Auth (OTP + Google), Razorpay Flutter + web stub, FCM + flutter_local_notifications, cached_network_image/shimmer for 60fps lists.
- **Backend (NestJS 11)**: Modular domains for auth, courses, enrollments, payments, coupons, devices, certificates, notifications, search, support; BullMQ + Redis queues for jobs; class-validator DTOs; Jest unit + e2e.
- **Data (Supabase Postgres + RLS + RPC)**: Profiles, devices + change-requests, courses/sections/lessons, carts, enrollments, payments, coupons, invoices, sessions/recordings, wishlists, notifications, support tickets — row-level isolation per learner.
- **Media & integrations**: Cloudinary/S3 asset pipeline with signed uploads, AI Hindi/English dubbing hooks, SendGrid/SMS OTP fallback, Firebase Admin push fan-out.

Shipped payment integrity, content protection and delivery, and operator tooling for a training institute's entire enrolment → live class → certification loop.
		`,
		viewUrl: 'https://play.google.com/store/apps/details?id=com.tensorik.mbt_lms',
		caseStudyUrl: '/case-studies/mbt-learning-lms-piracy-protection',
		techStack: ['skill_flutter', 'skill_dart', 'skill_nestjs', 'skill_nextjs', 'skill_typescript', 'skill_supabase', 'skill_firebase', 'skill_razorpay'],
	},

	mbtServiceCentre: {
		fromDate: 'Dec 2026',
		toDate: 'Present',
		projectName: 'MBT One Stop Service Centre',
		orgName: 'Tensorik Technologies • Client: MBT',
		imageURL: mbtImg,
		featured: true,
		description: `
Client Project · Tensorik Technologies

Built an internal staff workspace for MBT One Stop Service Centre to manage repair job sheets, payments, expenses, reports, staff access and audit history.

### Key Features:
- **Job sheets**: Record customer and repair details, complaints, payments, spare costs, status, acceptance, refunds and remarks; find and filter job records.
- **Accounts and reports**: Review customer payments, spare expenses and other expenses across a selected reporting period.
- **Staff administration**: Manage staff access with role-based permissions and searchable, date-filtered audit logs.
- **Responsive workspace**: Forms and navigation adapt to mobile screens, with tables presented as cards on narrow layouts.

![MBT One Stop Service Centre staff sign-in screen](/images/project/mbt-service-centre/login.webp)
![MBT One Stop Service Centre job sheets screen](/images/project/mbt-service-centre/job-sheets.webp)

### Implementation:
- **Application**: Next.js and TypeScript.
- **Authentication and data**: Supabase Auth and Supabase Postgres, with server-side access controls and database policies.

		`,
		viewUrl: 'https://www.tensoriktechnologies.com/case-studies/mbt-service-centre',
		techStack: ['skill_nextjs', 'skill_typescript', 'skill_supabase'],
	},

	tensorikFinBank: {
		fromDate: 'Dec 2026',
		toDate: 'Present',
		projectName: 'Tensorik FinBank',
		orgName: 'Tensorik Technologies • Demo Product',
		imageURL: finbankImg,
		featured: true,
		description: `
Demo Product · Tensorik Technologies

An interactive banking demo for exploring accounts, transactions, cards, payments and financial insights.

![FinBank transactions filtered to a pending travel payment](/images/project/finbank/transactions.jpg)
![FinBank analytics showing income, completed expenses and category breakdown](/images/project/finbank/analytics.jpg)

### Product Features:
- **Accounts and activity**: Review savings, current and fixed deposit balances, cash flow, spending breakdown and recent activity.
- **Transactions**: Filter activity by account, category or payment status.
- **Payments**: Explore cards, transfers, beneficiaries and scheduled payments.
- **Financial insights**: Compare income with completed expenses over a selected period and review account statements.

### Tech Stack:
- **Next.js** for pages, routing and interactive experience.
- **Tailwind CSS** for responsive layouts and components.

The demo includes a pending ₹620 travel payment to illustrate how pending activity appears separately from completed expenses.
		`,
		viewUrl: 'https://tensorik-finbank.vercel.app/',
		techStack: ['skill_nextjs', 'skill_tailwindcss'],
	},


eduLinkUp: {
	fromDate: 'Nov 2025',
	toDate: 'Present',
	projectName: 'EduLinkUp — Full-Stack Platform Engineering',
	orgName: 'EduLinkUp • Founding Engineer',
	imageURL: eduLinkUpImg,
	logoFit: 'contain',
	featured: true,
	description: `
Product Platform · EduLinkUp

Began as an open-source community initiative and grew into a unified education and developer ecosystem. Architected and engineered from its earliest stages, bringing learning, coding practice, open-source contributions, career opportunities, and community-built applications into a single Next.js platform.

### Core Product Systems:
- **Learning Platform**: Chapter-based courses, progress tracking, test series, assessments, and verifiable certificates with QR-based validation.
- **ELUCode & Labs**: In-browser coding environment with submission judging, complemented by hands-on Linux and Python labs.
- **Developer App Store**: Community-driven discovery of developer tools, AI assistants, games, and open-source projects, with bookmarks and store analytics.
- **ELUSOC**: Open-source contribution program featuring leaderboards, partner tiers, badges, bonus points, and certificates.
- **Careers & Recruitment**: Internship and job listings, application workflows, offer-letter generation, and role-based administration.
- **Payments & Entitlements**: Razorpay-powered subscriptions, premium access controls, and referral/rewards workflows with rate limiting and auditability.
- **Community & Content**: Blogs, events, campus ambassador programs, newsletters, and DSA practice.
- **Administration**: Centralized management of users, courses, internships, jobs, coupons, and platform analytics.

### Engineering & Architecture:
- **Application**: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS, and a Radix-based component system.
- **Data & Security**: Supabase PostgreSQL, authentication, Row Level Security (RLS), storage, and database-backed business logic.
- **Infrastructure**: Google Cloud Run autoscaling behind Cloudflare, with Sentry monitoring, rate limiting, and SSO integration.
- **Code Execution**: Monaco-based editor integrated with a pluggable multi-language judging system and sandboxed execution environments.
- **Integrations & Quality**: Razorpay, transactional email via React Email and Brevo/Resend, PDF and certificate generation, and Playwright end-to-end testing.

Evolved from an open-source community initiative into a broader developer ecosystem, supporting 2,700+ monthly active users across 100+ countries, onboarding 100+ interns, and accommodating 300+ new signups per month.
	`,
	viewUrl: 'https://edulinkup.dev',
	caseStudyUrl: '/case-studies/edulinkup-learning-platform',
	techStack: [
		'skill_nextjs',
		'skill_reactjs',
		'skill_typescript',
		'skill_tailwindcss',
		'skill_supabase',
		'skill_framer_motion',
		'skill_razorpay',
	],
},

	dRajeshProductions: {
		fromDate: '2026',
		toDate: '2026',
		projectName: 'D. Rajesh Productions',
		orgName: 'Tensorik Technologies • Client: D. Rajesh Productions',
		imageURL: dRajeshImg,
		logoFit: 'contain',
		featured: false,
		description: `
Client Project · Tensorik Technologies

Designed and developed a cinematic film production website with a private publishing workspace for D. Rajesh Productions. The platform showcases films, journals, and visual galleries, while giving administrators a dedicated dashboard to manage content and incoming enquiries.

![](/images/project/d-rajesh-productions.jpg)

### Key Features:
- **Film Catalogue**: Searchable filmography with genre and year filters.
- **Visual Archive**: Categorized desktop and mobile galleries for photography and promotional artwork.
- **Admin Workspace**: Private dashboard for managing content totals, publishing actions, film records, and enquiries.
		`,
		viewUrl: 'https://www.drajeshproductions.com/',
		techStack: [
			'skill_nextjs',
			'skill_reactjs',
			'skill_typescript',
			'skill_tailwindcss',
		],
	},

	gadgetWorld: {
		fromDate: '2026',
		toDate: '2026',
		projectName: 'Gadget World',
		orgName: 'Tensorik Technologies • Client: Gadget World',
		imageURL: gadgetWorldImg,
		logoFit: 'contain',
		featured: false,
		description: `
Client Project · Tensorik Technologies — Shipped to Google Play (com.tensorik.gadgetworld)

Built an Android shopping app and admin workspace for Gadget World, featuring product browsing, deals, categories, favourites, cart review, order tracking, and catalogue management.

![](/images/project/gadgetworld.webp)

### Key Features:
- **Shopping Experience**: Featured offers, category browsing, favourites, cart management with coupon support, and order status tracking.
- **Admin Workspace**: Product management with search, filters, listing controls, and an overview dashboard.
		`,
		viewUrl: 'https://play.google.com/store/apps/details?id=com.tensorik.gadgetworld',
		techStack: [
			'skill_flutter',
			'skill_nextjs',
			'skill_typescript',
			'skill_tailwindcss',
		],
	},

	ganeshSweets: {
		fromDate: '2026',
		toDate: '2026',
		projectName: 'Ganesh Sweets',
		orgName: 'Tensorik Technologies • Client: Ganesh Sweets',
		imageURL: ganeshSweetsImg,
		logoFit: 'contain',
		featured: false,
		description: `
Client Project · Tensorik Technologies

Built a web catalogue for Ganesh Sweets, a Vijayawada sweet shop. Customers can compare sweets and pack sizes (250 g, 500 g, 1 kg), then use WhatsApp to order an item or discuss custom wedding, festival, and corporate bulk orders.

![](/images/project/ganeshsweets-showcase.png)

### Key Features:
- **Product Catalogue**: Fresh batches, best sellers, and home foods with transparent pricing per pack size.
- **WhatsApp Ordering**: Prefilled WhatsApp enquiry links for individual items and 9 dedicated service categories.
		`,
		viewUrl: 'https://www.ganeshsweets.in/',
		techStack: [
			'skill_nextjs',
			'skill_reactjs',
			'skill_typescript',
			'skill_tailwindcss',
		],
	},


	mrServices: {
		fromDate: '2026',
		toDate: '2026',
		projectName: 'MR Services',
		orgName: 'Tensorik Technologies • Client: MR Services',
		imageURL: mrServicesImg,
		logoFit: 'contain',
		featured: false,
		description: `
Client Project · Tensorik Technologies

Built a service website for MR Services, an electronics and home appliance repair business in Visakhapatnam. Visitors can explore repair options, check doorstep service coverage, and contact the team through WhatsApp or phone.

![MR Services homepage showing repair services and WhatsApp booking](/images/project/mr-services-homepage.png)

### Key Features:
- **Service Discovery**: Dedicated listings for laptop, mobile, LED TV, washing machine, and home theatre repairs.
- **Direct Enquiries**: Service-specific WhatsApp booking links and click-to-call contact options.
- **Local Coverage**: Service area information for Madhurawada, Gajuwaka, RTC Complex, Tagarapu Valasa, and MVP Colony.
- **Business Showcase**: Repair imagery, a workshop video, supported brands, and company information.
		`,
		viewUrl: 'https://www.mrservices.co.in/',
		techStack: ['skill_nextjs', 'skill_reactjs'],
	},

	/*
	mzone: {
		fromDate: '2026',
		toDate: '2026',
		projectName: 'MZone',
		orgName: 'Tensorik Technologies • Client: MZone',
		imageURL: mzoneImg,
		logoFit: 'cover',
		featured: false,
		description: `
Client Project · Tensorik Technologies

Built a storefront for MZone bringing everyday tech accessories and iPhone repair options into one site. Visitors can browse by collection, device brand (Apple and Samsung), or workspace gear, or jump directly to iPhone repair services.

![](/images/project/mzone.webp)

### Key Features:
- **Collection & Brand Browsing**: Dedicated entry points for collections, new arrivals, workspace gear, Apple, and Samsung.
- **iPhone Repair Services**: Service cards for screen, battery, camera and back glass, and logic board repair with structured contact topics.
		`,
		viewUrl: 'https://mzone-two.vercel.app/',
		techStack: [
			'skill_nextjs',
			'skill_reactjs',
			'skill_typescript',
			'skill_tailwindcss',
		],
	},
	*/

};
