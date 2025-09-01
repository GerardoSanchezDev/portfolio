import { NextResponse } from "next/server"

export const dynamic = "force-static"

// Mock project data - replace with your actual database
const projects = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description:
      "Full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard. Built for scalability and performance.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Redis"],
    githubUrl: "https://github.com/alexchen/ecommerce-platform",
    liveUrl: "https://shop-demo.vercel.app",
    imageUrl: "/ecommerce-dashboard.png",
    completedDate: "2024-12-15",
    featured: true,
  },
  {
    id: "2",
    title: "Task Management System",
    description:
      "Collaborative project management tool with real-time updates, team chat, and advanced analytics. Supports agile workflows and custom integrations.",
    technologies: ["React", "Node.js", "MongoDB", "Socket.io", "AWS"],
    githubUrl: "https://github.com/alexchen/task-manager",
    liveUrl: "https://taskflow-demo.vercel.app",
    imageUrl: "/task-management-interface.png",
    completedDate: "2024-11-20",
    featured: true,
  },
  {
    id: "3",
    title: "AI Content Generator",
    description:
      "AI-powered content creation platform with multiple model support, custom templates, and team collaboration features.",
    technologies: ["Next.js", "OpenAI API", "Supabase", "Tailwind"],
    githubUrl: "https://github.com/alexchen/ai-content-gen",
    liveUrl: "https://ai-writer-demo.vercel.app",
    imageUrl: "/ai-writing-interface.png",
    completedDate: "2024-10-05",
    featured: false,
  },
  {
    id: "4",
    title: "Real-time Analytics Dashboard",
    description:
      "High-performance analytics dashboard with live data visualization, custom metrics, and automated reporting capabilities.",
    technologies: ["React", "D3.js", "WebSocket", "Python", "Docker"],
    githubUrl: "https://github.com/alexchen/analytics-dashboard",
    imageUrl: "/analytics-dashboard-charts.png",
    completedDate: "2024-09-12",
    featured: false,
  },
]

export async function GET() {
  try {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Sort by featured first, then by completion date
    const sortedProjects = projects.sort((a, b) => {
      if (a.featured && !b.featured) return -1
      if (!a.featured && b.featured) return 1
      return new Date(b.completedDate).getTime() - new Date(a.completedDate).getTime()
    })

    return NextResponse.json(sortedProjects)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 })
  }
}
