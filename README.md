# Aerotech Precision Manufacturing - Website

A production-ready marketing website for Aerotech Precision Manufacturing, built with Next.js 14, TypeScript, Tailwind CSS, and shadcn/ui.

## 🚀 Features

- **Modern Design**: Clean, professional design focused on lead generation
- **Responsive Layout**: Mobile-first design with desktop optimization
- **Performance**: Optimized for Lighthouse scores ≥95
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation
- **SEO Optimized**: Meta tags, sitemap, and structured data
- **Contact Form**: RFQ form with validation and file upload support
- **Industry Pages**: Dedicated pages for capabilities, machinery, quality, and industries

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod validation
- **Deployment**: Vercel (HTTPS by default)

## 📁 Project Structure

```
aerotech/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/               # API routes
│   │   ├── capabilities/      # Capabilities page
│   │   ├── machinery/         # Machinery page
│   │   ├── quality/           # Quality page
│   │   ├── industries/        # Industries page
│   │   ├── work/              # Work portfolio page
│   │   ├── about/             # About page
│   │   ├── rfq/               # RFQ page
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Homepage
│   ├── components/            # React components
│   │   ├── ui/                # shadcn/ui components
│   │   └── sections/          # Page sections
│   └── lib/                   # Utilities and constants
├── public/                    # Static assets
├── components.json            # shadcn/ui configuration
├── tailwind.config.ts         # Tailwind configuration
├── next.config.js             # Next.js configuration
└── package.json               # Dependencies
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd aerotech
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📝 Environment Variables

No environment variables are required for v1. The site is configured to work out of the box.

## 🎨 Customization

### Colors
The primary accent color is `#2563EB` (blue). You can customize this in:
- `tailwind.config.ts` - Main accent color
- `src/app/globals.css` - CSS custom properties

### Content
Update company information in:
- `src/lib/constants.ts` - Site metadata, navigation, and company details
- Individual page components for specific content

### Styling
- Modify `src/app/globals.css` for global styles
- Update `tailwind.config.ts` for theme customization
- Component-specific styles use Tailwind utility classes

## 📱 Pages

### Homepage (`/`)
- Hero section with main value proposition
- Value pillars (4 cards)
- Capabilities overview
- Machinery showcase
- Quality highlights
- Industries served
- RFQ CTA band
- Contact form

### Secondary Pages
- **Capabilities** (`/capabilities`) - Manufacturing capabilities and specifications
- **Machinery** (`/machinery`) - Equipment details and specifications
- **Quality** (`/quality`) - Quality control process and equipment
- **Industries** (`/industries`) - Industry-specific solutions
- **Work** (`/work`) - Project portfolio and case studies
- **About** (`/about`) - Company history, team, and facility
- **RFQ** (`/rfq`) - Request for quote form

## 🔧 API Routes

### `/api/rfq` (POST)
Handles RFQ form submissions:
- Validates input with Zod schema
- Logs submission to console (v1)
- Returns success/error response
- Ready for database integration

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on push

### Manual Deployment

1. Build the project:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

## 📊 Performance

The site is optimized for:
- **Lighthouse Performance**: ≥95
- **Accessibility**: ≥95  
- **Best Practices**: ≥95
- **SEO**: ≥95

## ♿ Accessibility

- Semantic HTML structure
- Proper ARIA labels
- Keyboard navigation support
- Sufficient color contrast
- Screen reader compatibility

## 🔒 Security

- Security headers via middleware
- Content Security Policy (CSP)
- XSS protection
- CSRF protection ready

## 📈 SEO

- Meta tags for all pages
- Open Graph and Twitter cards
- Structured data ready
- Sitemap generation
- Robots.txt

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is proprietary software for Aerotech Precision Manufacturing.

## 📞 Support

For technical support or questions about the website, contact the development team.

---

**Built with ❤️ for Aerotech Precision Manufacturing**
