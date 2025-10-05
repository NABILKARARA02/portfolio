"use client"

import { ExternalLink, Github, ImageIcon } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/contexts/language-context"

export function Projects() {
  const { t } = useLanguage()

  const projects = [
    {
      title: t.projects.connectify.title,
      description: t.projects.connectify.description,
      technologies: ["React", "Node.js", "MongoDB", "Socket.io"],
      github: "https://github.com/nkarara/connectify",
      demo: "https://connectify-demo.vercel.app",
    },
    {
      title: t.projects.gestionEmployes.title,
      description: t.projects.gestionEmployes.description,
      technologies: ["Angular", "Spring Boot", "PostgreSQL", "JWT"],
      github: "https://github.com/nkarara/gestion-employes",
    },
    {
      title: t.projects.transRoto.title,
      description: t.projects.transRoto.description,
      technologies: ["React Native", "Firebase", "Google Maps API"],
      github: "https://github.com/nkarara/trans-roto",
      demo: "https://trans-roto-demo.vercel.app",
    },
    {
      title: t.projects.todoApp.title,
      description: t.projects.todoApp.description,
      technologies: ["Vue.js", "Tailwind CSS", "Supabase"],
      github: "https://github.com/nkarara/todo-app",
      demo: "https://todo-app-demo.vercel.app",
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12">
          {/* Section Header */}
          <div className="space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold">{t.projects.title}</h2>
            <div className="h-1 w-20 bg-primary rounded-full"></div>
            <p className="text-lg text-muted-foreground max-w-2xl">{t.projects.description}</p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden group hover:border-primary hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden bg-muted flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <ImageIcon className="h-12 w-12 text-muted-foreground/40 mx-auto" />
                    <p className="text-sm text-muted-foreground/60">Main Screenshot</p>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
                </div>

                {/* Project Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>

                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>

                  <div className="flex gap-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-16 h-16 rounded border-2 border-dashed border-muted-foreground/20 flex items-center justify-center bg-muted/30"
                      >
                        <ImageIcon className="h-4 w-4 text-muted-foreground/30" />
                      </div>
                    ))}
                    <div className="flex items-center text-xs text-muted-foreground/50 ml-2">
                      {t.projects.viewGallery}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 pt-2">
                    <Button asChild variant="outline" size="sm" className="group/btn bg-transparent">
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4 group-hover/btn:rotate-12 transition-transform" />
                        {t.projects.github}
                      </a>
                    </Button>
                    {project.demo && (
                      <Button asChild size="sm" className="group/btn">
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                          {t.projects.liveDemo}
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
