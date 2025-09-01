import type { Metadata } from "next"
import { DeveloperInfo } from "@/components/portfolio/developer-info"
import { ProjectsGrid } from "@/components/portfolio/projects-grid"
import { cyberpunkTheme } from "@/lib/theme-config"

export const metadata: Metadata = {
  title: "Gerardo Sanchez - Full Stack Developer | Cyberpunk Portfolio",
  description:
    "Experienced full-stack developer specializing in React, Next.js, and modern web technologies. View my latest projects and get in touch.",
  keywords: ["full stack developer", "React", "Next.js", "TypeScript", "web development", "portfolio"],
  authors: [{ name: "Gerardo Sanchez" }],
  openGraph: {
    title: "Gerardo Sanchez - Full Stack Developer",
    description: "Experienced full-stack developer specializing in React, Next.js, and modern web technologies.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gerardo Sanchez - Full Stack Developer",
    description: "Experienced full-stack developer specializing in React, Next.js, and modern web technologies.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function PortfolioPage() {
  return (
    <div className={`min-h-screen bg-${cyberpunkTheme.colors.background} text-${cyberpunkTheme.colors.text.primary}`}>
      {/* Header */}
      <header className={`bg-${cyberpunkTheme.colors.surface} border-b border-${cyberpunkTheme.colors.border} p-6`}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1
                className={`text-${cyberpunkTheme.colors.primary} ${cyberpunkTheme.fonts.mono} font-bold ${cyberpunkTheme.fonts.size.lg} tracking-wider`}
              >
                DEVELOPER.EXE
              </h1>
              <p className={`text-${cyberpunkTheme.colors.text.muted} ${cyberpunkTheme.fonts.size.xs}`}>
                v3.2.1 PORTFOLIO_SYSTEM
              </p>
            </div>
            <div className={`text-${cyberpunkTheme.colors.text.muted} ${cyberpunkTheme.fonts.size.xs}`}>
              LAST_DEPLOY: {new Date().toLocaleDateString()}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left Side - Developer Info */}
          <div className="lg:col-span-2">
            <DeveloperInfo />
          </div>

          {/* Right Side - Projects */}
          <div className="lg:col-span-3">
            <ProjectsGrid />
          </div>
        </div>
      </main>
    </div>
  )
}
