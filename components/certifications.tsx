"use client"

import { ExternalLink, ImageIcon } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"

export function Certifications() {
  const { t } = useLanguage()

  const certifications = [
    {
      title: t.certifications.oracle.title,
      issuer: t.certifications.oracle.issuer,
      date: t.certifications.oracle.date,
      description: t.certifications.oracle.description,
      link: "https://education.oracle.com/oracle-cloud-infrastructure-2024-devops-professional/pexam_1Z0-1109-24",
    },
    {
      title: t.certifications.javaOOP.title,
      issuer: t.certifications.javaOOP.issuer,
      date: t.certifications.javaOOP.date,
      description: t.certifications.javaOOP.description,
      link: "https://www.coursera.org/learn/java-programming",
    },
    {
      title: t.certifications.reactBasics.title,
      issuer: t.certifications.reactBasics.issuer,
      date: t.certifications.reactBasics.date,
      description: t.certifications.reactBasics.description,
      link: "https://www.coursera.org/learn/react-basics",
    },
    {
      title: t.certifications.azureNetworks.title,
      issuer: t.certifications.azureNetworks.issuer,
      date: t.certifications.azureNetworks.date,
      description: t.certifications.azureNetworks.description,
      link: "https://www.coursera.org/learn/virtual-networks-in-azure",
    },
  ]

  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12">
          {/* Section Header */}
          <div className="space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold">{t.certifications.title}</h2>
            <div className="h-1 w-20 bg-primary rounded-full"></div>
            <p className="text-lg text-muted-foreground max-w-2xl">{t.certifications.description}</p>
          </div>

          {/* Certifications Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="p-6 hover:border-primary hover:shadow-lg transition-all duration-300 group">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted flex items-center justify-center border-2 border-dashed border-muted-foreground/20">
                      <ImageIcon className="h-6 w-6 text-muted-foreground/30" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-3">
                    <div>
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{cert.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {cert.issuer} • {cert.date}
                      </p>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed">{cert.description}</p>

                    <Button asChild variant="outline" size="sm" className="group/btn bg-transparent">
                      <a href={cert.link} target="_blank" rel="noopener noreferrer">
                        {t.certifications.viewCertification}
                        <ExternalLink className="ml-2 h-3 w-3 group-hover/btn:translate-x-1 transition-transform" />
                      </a>
                    </Button>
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
