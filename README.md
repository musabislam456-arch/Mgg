# ResumeAI Pro - AI-Powered Resume Builder SaaS

A production-ready, full-stack SaaS application for creating professional, ATS-optimized resumes with AI assistance.

## 🚀 Features

### Core Features
- **AI Resume Generation** - Generate professional resume content using Groq API (with Gemini fallback)
- **50+ Professional Templates** - ATS-friendly templates for all industries and career levels
- **Smart Resume Editor** - Intuitive resume builder with live preview
- **Cover Letter Generator** - AI-powered cover letter creation
- **ATS Optimization** - Ensure your resume passes through Applicant Tracking Systems
- **Multiple Export Formats** - PDF, DOCX, TXT, JSON, HTML export
- **Resume Scoring** - Get feedback and improvement suggestions
- **Mobile-First Design** - Fully responsive and optimized for mobile devices

### AI Features
1. AI Resume Summary Generator
2. AI Cover Letter Generator
3. AI Skills Generator
4. AI Experience Rewriter
5. ATS Optimization Checker
6. Resume Score Checker
7. Job Match Analyzer
8. LinkedIn Bio Generator
9. Interview Questions Generator
10. Career Suggestions
11. Resume Chat Assistant
12. AI Resume Cleaner

### Authentication & Subscription
- **Firebase Authentication** - Google, Facebook, Email/Password sign-in
- **Guest Mode** - Use without signing up (limited features)
- **Free Tier** - 50 daily AI credits
- **Pro Plan** - Unlimited AI credits, premium templates
- **Business Plan** - Team management, API access, custom branding

### SEO Optimization
- Dynamic metadata and Open Graph tags
- Structured schema markup
- XML Sitemap
- Robots.txt
- Fast indexing optimization
- Internal linking structure
- SEO-optimized blog system

### Pages Included
- Homepage with hero section
- Resume Builder
- Cover Letter Generator
- Templates Gallery
- Pricing Page
- Blog System with 6+ sample articles
- Dashboard (for logged-in users)
- Career Tips & Resources
- About Us
- Contact Page
- FAQ
- Privacy Policy
- Terms of Service
- Login/Register

## 🛠 Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations
- **React Hook Form** - Form management
- **Zod** - Schema validation

### Backend & APIs
- **Next.js API Routes** - Serverless backend
- **Firebase** - Authentication and Firestore database
- **Groq API** - Primary AI model (llama-3.1-8b-instant)
- **Google Gemini** - Fallback AI model (gemini-2.5-pro)

### Utilities
- **jsPDF** - PDF generation
- **DOCX** - DOCX file generation
- **Recharts** - Charts and analytics
- **React Hot Toast** - Notifications
- **Zustand** - State management
- **SWR** - Data fetching

## 📋 Project Structure

```
.
├── app/
│   ├── api/                    # API routes
│   │   ├── generate/          # AI generation
│   │   └── export/            # Export functionality
│   ├── (pages)/
│   │   ├── page.tsx           # Homepage
│   │   ├── builder/           # Resume builder
│   │   ├── cover-letter/      # Cover letter generator
│   │   ├── templates/         # Templates page
│   │   ├── pricing/           # Pricing page
│   │   ├── blog/              # Blog pages
│   │   ├── dashboard/         # User dashboard
│   │   ├── login/             # Login page
│   │   ├── register/          # Sign up page
│   │   ├── career-tips/       # Career resources
│   │   ├── about/             # About page
│   │   ├── contact/           # Contact page
│   │   ├── faq/               # FAQ page
│   │   ├── privacy/           # Privacy policy
│   │   └── terms/             # Terms of service
│   ├── layout.tsx             # Root layout
│   ├── globals.css            # Global styles
│   ├── sitemap.ts             # XML sitemap
│   └── robots.txt             # Robots.txt
├── components/                 # Reusable React components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── Templates.tsx
│   ├── Pricing.tsx
│   ├── Testimonials.tsx
│   ├── BlogPreview.tsx
│   ├── FAQ.tsx
│   └── CTA.tsx
├── lib/                        # Utility functions
│   ├── firebase.ts            # Firebase configuration
│   ├── ai.ts                  # AI API functions
│   ├── auth.ts                # Authentication utilities
│   ├── db.ts                  # Database operations
│   └── utils.ts               # Helper functions
├── types/                      # TypeScript type definitions
│   └── index.ts
├── public/                     # Static assets
│   ├── robots.txt
│   └── favicon.ico
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── .env.example
└── README.md
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js 18+ and npm/yarn
- Firebase account
- Groq API key
- Google Gemini API key

### 1. Clone and Install
```bash
# Install dependencies
npm install

# or
yarn install
```

### 2. Environment Variables
Create `.env.local` file:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
FIREBASE_ADMIN_SDK_KEY=your_admin_sdk_json

# AI APIs
GROQ_API_KEY=your_groq_api_key
GEMINI_API_KEY=your_gemini_api_key

# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

### 3. Firebase Setup
- Create a Firebase project
- Enable Authentication (Google, Facebook, Email/Password)
- Create Firestore database with collections:
  - `users`
  - `resumes`
  - `cover_letters`
  - `ai_generations`
  - `blog_posts`
  - `templates`
  - `subscriptions`

### 4. Run Development Server
```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## 📦 Building for Production

### Build
```bash
npm run build
```

### Start Production Server
```bash
npm run start
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

The application is fully compatible with Vercel. No additional configuration needed.

### Deploy to Netlify
The application can also be deployed to Netlify. Set environment variables in Netlify dashboard.

### Deploy to Other Platforms
- AWS Amplify
- Heroku
- Railway
- DigitalOcean App Platform

## 📊 Database Schema

### Users Collection
```typescript
{
  uid: string
  email: string
  displayName: string
  photoURL?: string
  subscription: "free" | "pro" | "business"
  aiCredits: number
  createdAt: Timestamp
  updatedAt: Timestamp
}
```

### Resumes Collection
```typescript
{
  id: string
  userId: string
  title: string
  content: ResumeContent
  template: string
  createdAt: Timestamp
  updatedAt: Timestamp
  isPublic: boolean
  views: number
}
```

## 🔐 Security Features

- Prompt injection protection
- XSS protection
- Input sanitization
- Rate limiting on API routes
- Firebase security rules
- HTTPS only
- CORS protection
- CSP headers

## 🎯 SEO Optimization

- ✅ Dynamic metadata
- ✅ Open Graph tags
- ✅ Twitter Cards
- ✅ Structured schema markup
- ✅ XML sitemap
- ✅ Robots.txt
- ✅ Internal linking
- ✅ Mobile optimization
- ✅ Fast Core Web Vitals
- ✅ Image optimization

## 📱 Performance

- Mobile-first responsive design
- Optimized bundle size
- Image optimization
- Code splitting
- Lazy loading
- Server-side rendering
- Static generation where possible
- Edge caching

## 🎨 Design System

- Glassmorphism effects
- Modern gradients
- Dark/Light mode support
- Smooth animations with Framer Motion
- Consistent component library
- Accessible form inputs
- Responsive grid layouts

## 🧪 Testing (Ready to Implement)

Structure is in place for:
- Unit tests (Jest)
- Component tests (React Testing Library)
- E2E tests (Cypress)
- Performance testing
- Accessibility testing

## 📚 API Endpoints

### AI Generation
```
POST /api/generate
Body: { prompt: string, type: string, context?: string }
```

### Resume Export
```
POST /api/export
Body: { format: string, resumeContent: object }
```

## 🔄 AI Model Strategy

1. **Primary**: Groq API (llama-3.1-8b-instant)
   - Fast
   - Cost-effective
   - High quality

2. **Fallback**: Google Gemini (gemini-2.5-pro)
   - Automatic switching on Groq failure
   - Seamless user experience
   - No error messages shown

## 📖 Documentation

Comprehensive documentation available for:
- API integration
- Authentication flow
- Database operations
- AI prompt engineering
- Deployment strategies
- Performance optimization

## 🤝 Contributing

Contributions welcome! Please follow the existing code style and conventions.

## 📄 License

MIT License - feel free to use this for commercial projects.

## 👨‍💻 Creator

Built by **Musab Bin Umair**
- Email: [ketnot786@gmail.com](mailto:ketnot786@gmail.com)
- Website: [resumeai-pro.com](https://resumeai-pro.com)

## 🙏 Support

For support, email ketnot786@gmail.com or visit the contact page.

## 🎯 Roadmap

### Upcoming Features
- [ ] Video resume builder
- [ ] AI interview preparation
- [ ] Resume analytics dashboard
- [ ] Team collaboration features
- [ ] Advanced ATS scoring
- [ ] LinkedIn direct integration
- [ ] PDF annotation tools
- [ ] Resume templates marketplace
- [ ] Job board integration
- [ ] Social sharing features

---

**ResumeAI Pro** - Making professional resumes accessible to everyone! 🚀
