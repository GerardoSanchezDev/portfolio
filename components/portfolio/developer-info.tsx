"use client"

import { Github, Linkedin, Mail, MapPin, Calendar, Code, Database, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cyberpunkTheme } from "@/lib/theme-config"

export function DeveloperInfo() {
  const socialLinks = [
    { icon: Github, label: "GitHub", href: "https://github.com/alexchen", color: "text-white" },
    { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/alexchen", color: "text-blue-400" },
    { icon: Mail, label: "Email", href: "mailto:alex@example.com", color: `text-${cyberpunkTheme.colors.primary}` },
  ]

  const skills = [
    { icon: Code, label: "Frontend", tech: "React, Next.js, TypeScript" },
    { icon: Database, label: "Backend", tech: "Node.js, PostgreSQL, Redis" },
    { icon: Smartphone, label: "Mobile", tech: "React Native, Flutter" },
  ]

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Profile Section */}
      <div
        className={`bg-${cyberpunkTheme.colors.surface} border border-${cyberpunkTheme.colors.border} rounded p-4 md:p-6 ${cyberpunkTheme.effects.glow}`}
      >
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-4 md:mb-6">
          <div
            className={`w-16 h-16 md:w-20 md:h-20 bg-${cyberpunkTheme.colors.primary} rounded-full flex items-center justify-center flex-shrink-0`}
          >
            <span
              className={`${cyberpunkTheme.fonts.mono} font-bold text-lg md:${cyberpunkTheme.fonts.size.xl} text-black`}
            >
              AC
            </span>
          </div>
          <div className="text-center sm:text-left">
            <h1
              className={`text-xl md:${cyberpunkTheme.fonts.size["2xl"]} font-bold text-${cyberpunkTheme.colors.text.primary}`}
            >
              Gerardo Sanchez
            </h1>
            <p
              className={`text-${cyberpunkTheme.colors.primary} ${cyberpunkTheme.fonts.mono} text-sm md:${cyberpunkTheme.fonts.size.sm}`}
            >
              FULL_STACK_DEVELOPER.exe
            </p>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <MapPin className={`w-4 h-4 text-${cyberpunkTheme.colors.text.secondary}`} />
            <span className={`text-sm md:${cyberpunkTheme.fonts.size.sm} text-${cyberpunkTheme.colors.text.secondary}`}>
              San Francisco, CA
            </span>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <Calendar className={`w-4 h-4 text-${cyberpunkTheme.colors.text.secondary}`} />
            <span className={`text-sm md:${cyberpunkTheme.fonts.size.sm} text-${cyberpunkTheme.colors.text.secondary}`}>
              5+ years experience
            </span>
          </div>
        </div>

        <p
          className={`text-${cyberpunkTheme.colors.text.secondary} text-sm md:${cyberpunkTheme.fonts.size.sm} leading-relaxed text-center sm:text-left`}
        >
          Passionate full-stack developer with expertise in modern web technologies. I build scalable applications that
          solve real-world problems with clean, efficient code and exceptional user experiences.
        </p>
      </div>

      {/* Skills Section */}
      <div
        className={`bg-${cyberpunkTheme.colors.surface} border border-${cyberpunkTheme.colors.border} rounded p-4 md:p-6`}
      >
        <h2
          className={`text-lg md:${cyberpunkTheme.fonts.size.lg} font-bold text-${cyberpunkTheme.colors.primary} mb-4 ${cyberpunkTheme.fonts.mono} text-center sm:text-left`}
        >
          SKILL_MATRIX.json
        </h2>
        <div className="space-y-3 md:space-y-4">
          {skills.map((skill, index) => (
            <div key={index} className="flex items-start gap-3">
              <skill.icon className={`w-5 h-5 text-${cyberpunkTheme.colors.accent} mt-0.5 flex-shrink-0`} />
              <div className="min-w-0 flex-1">
                <div
                  className={`text-sm md:${cyberpunkTheme.fonts.size.sm} font-medium text-${cyberpunkTheme.colors.text.primary}`}
                >
                  {skill.label}
                </div>
                <div
                  className={`text-xs md:${cyberpunkTheme.fonts.size.xs} text-${cyberpunkTheme.colors.text.secondary} break-words`}
                >
                  {skill.tech}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <div
        className={`bg-${cyberpunkTheme.colors.surface} border border-${cyberpunkTheme.colors.border} rounded p-4 md:p-6`}
      >
        <h2
          className={`text-lg md:${cyberpunkTheme.fonts.size.lg} font-bold text-${cyberpunkTheme.colors.primary} mb-4 ${cyberpunkTheme.fonts.mono} text-center sm:text-left`}
        >
          CONNECT.exe
        </h2>
        <div className="space-y-2">
          {socialLinks.map((link, index) => (
            <Button
              key={index}
              variant="ghost"
              asChild
              className={`w-full justify-start gap-3 ${cyberpunkTheme.effects.transition} hover:bg-${cyberpunkTheme.colors.background} h-auto py-3`}
            >
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                <link.icon className={`w-5 h-5 ${link.color} flex-shrink-0`} />
                <span
                  className={`text-sm md:${cyberpunkTheme.fonts.size.sm} text-${cyberpunkTheme.colors.text.secondary}`}
                >
                  {link.label}
                </span>
              </a>
            </Button>
          ))}
        </div>
      </div>

      {/* Status Indicator */}
      <div className={`bg-${cyberpunkTheme.colors.surface} border border-${cyberpunkTheme.colors.border} rounded p-4`}>
        <div className="flex items-center justify-center sm:justify-start gap-2">
          <div
            className={`w-2 h-2 bg-${cyberpunkTheme.colors.success} rounded-full ${cyberpunkTheme.effects.pulse} flex-shrink-0`}
          ></div>
          <span
            className={`text-xs md:${cyberpunkTheme.fonts.size.xs} text-${cyberpunkTheme.colors.success} ${cyberpunkTheme.fonts.mono}`}
          >
            AVAILABLE_FOR_HIRE
          </span>
        </div>
        <div
          className={`text-xs md:${cyberpunkTheme.fonts.size.xs} text-${cyberpunkTheme.colors.text.muted} mt-1 text-center sm:text-left`}
        >
          Open to new opportunities
        </div>
      </div>
    </div>
  )
}
