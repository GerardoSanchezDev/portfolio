"use client"

import { useState, useEffect } from "react"
import { ExternalLink, Github, Calendar, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cyberpunkTheme } from "@/lib/theme-config"

interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  imageUrl?: string
  completedDate: string
  featured: boolean
}

export function ProjectsGrid() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchProjects() {
      try {
        const response = await fetch("/api/projects")
        if (!response.ok) throw new Error("Failed to fetch projects")
        const data = await response.json()
        setProjects(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error")
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  if (loading) {
    return (
      <div
        className={`bg-${cyberpunkTheme.colors.surface} border border-${cyberpunkTheme.colors.border} rounded p-6 md:p-8`}
      >
        <div className="flex items-center justify-center sm:justify-start gap-2 mb-4">
          <div
            className={`w-2 h-2 bg-${cyberpunkTheme.colors.primary} rounded-full ${cyberpunkTheme.effects.pulse}`}
          ></div>
          <span
            className={`text-sm md:${cyberpunkTheme.fonts.size.sm} text-${cyberpunkTheme.colors.primary} ${cyberpunkTheme.fonts.mono}`}
          >
            LOADING_PROJECTS...
          </span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className={`bg-${cyberpunkTheme.colors.surface} border border-red-500 rounded p-6 md:p-8`}>
        <div className="flex items-center justify-center sm:justify-start gap-2 mb-4">
          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
          <span className={`text-sm md:${cyberpunkTheme.fonts.size.sm} text-red-500 ${cyberpunkTheme.fonts.mono}`}>
            ERROR: {error}
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 md:mb-6">
        <h2
          className={`text-xl md:${cyberpunkTheme.fonts.size["2xl"]} font-bold text-${cyberpunkTheme.colors.primary} ${cyberpunkTheme.fonts.mono} text-center sm:text-left`}
        >
          PROJECT_ARCHIVE.db
        </h2>
        <div
          className={`text-${cyberpunkTheme.colors.text.muted} text-xs md:${cyberpunkTheme.fonts.size.xs} text-center sm:text-right`}
        >
          {projects.length} ENTRIES_FOUND
        </div>
      </div>

      <div className="space-y-4 md:space-y-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className={`bg-${cyberpunkTheme.colors.surface} border border-${cyberpunkTheme.colors.border} rounded p-4 md:p-6 ${cyberpunkTheme.effects.transition} hover:border-${cyberpunkTheme.colors.primary} ${project.featured ? cyberpunkTheme.effects.glow : ""}`}
          >
            {project.featured && (
              <div className="flex items-center justify-center sm:justify-start gap-2 mb-3">
                <div
                  className={`w-2 h-2 bg-${cyberpunkTheme.colors.primary} rounded-full ${cyberpunkTheme.effects.pulse}`}
                ></div>
                <span
                  className={`text-xs md:${cyberpunkTheme.fonts.size.xs} text-${cyberpunkTheme.colors.primary} ${cyberpunkTheme.fonts.mono}`}
                >
                  FEATURED_PROJECT
                </span>
              </div>
            )}

            <div className="flex flex-col gap-4 mb-4">
              {project.imageUrl && (
                <div className="flex justify-center sm:hidden">
                  <img
                    src={project.imageUrl || "/placeholder.svg"}
                    alt={`${project.title} preview`}
                    className={`w-full max-w-xs h-32 object-cover rounded border border-${cyberpunkTheme.colors.border}`}
                  />
                </div>
              )}

              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h3
                    className={`text-lg md:${cyberpunkTheme.fonts.size.lg} font-bold text-${cyberpunkTheme.colors.text.primary} mb-2 text-center sm:text-left`}
                  >
                    {project.title}
                  </h3>
                  <p
                    className={`text-${cyberpunkTheme.colors.text.secondary} text-sm md:${cyberpunkTheme.fonts.size.sm} leading-relaxed text-center sm:text-left`}
                  >
                    {project.description}
                  </p>
                </div>
                {project.imageUrl && (
                  <div className="ml-4 flex-shrink-0 hidden sm:block">
                    <img
                      src={project.imageUrl || "/placeholder.svg"}
                      alt={`${project.title} preview`}
                      className={`w-20 h-20 object-cover rounded border border-${cyberpunkTheme.colors.border}`}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Technologies */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-4">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <Tag className={`w-4 h-4 text-${cyberpunkTheme.colors.accent}`} />
              </div>
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className={`px-2 py-1 bg-${cyberpunkTheme.colors.background} border border-${cyberpunkTheme.colors.border} rounded text-xs md:${cyberpunkTheme.fonts.size.xs} text-${cyberpunkTheme.colors.accent} ${cyberpunkTheme.fonts.mono}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Date and Links */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <Calendar className={`w-4 h-4 text-${cyberpunkTheme.colors.text.muted}`} />
                <span className={`text-xs md:${cyberpunkTheme.fonts.size.xs} text-${cyberpunkTheme.colors.text.muted}`}>
                  {new Date(project.completedDate).toLocaleDateString()}
                </span>
              </div>
              <div className="flex gap-2 justify-center sm:justify-end">
                {project.githubUrl && (
                  <Button
                    variant="ghost"
                    size="sm"
                    asChild
                    className={`text-${cyberpunkTheme.colors.text.secondary} hover:text-${cyberpunkTheme.colors.primary}`}
                  >
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4" />
                    </a>
                  </Button>
                )}
                {project.liveUrl && (
                  <Button
                    variant="ghost"
                    size="sm"
                    asChild
                    className={`text-${cyberpunkTheme.colors.text.secondary} hover:text-${cyberpunkTheme.colors.primary}`}
                  >
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
