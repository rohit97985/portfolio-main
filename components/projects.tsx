import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    title: "Online Book Store",
    description:
      "A responsive web application for book browsing and purchasing. Implemented features such as book browsing, cart management, order processing, and admin inventory control with a clean user interface.",
    tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    link: "#",
    date: "Jan 2025",
  },
  {
    title: "Home Security System using Telegram Bot",
    description:
      "An IoT-based home security system using ESP32-CAM and sensors for motion, fire, and intrusion detection. Integrated Telegram Bot API for real-time alerts and remote monitoring capabilities.",
    tags: ["ESP32-CAM", "IoT", "Telegram API", "Sensors", "C++"],
    link: "#",
    date: "Jan 2025",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-[200px_1fr] gap-12">
          <div>
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Projects
            </h2>
          </div>
          <div className="space-y-12">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="group"
              >
                <div className="flex items-start justify-between gap-4 mb-1">
                  <span className="text-xs text-muted-foreground">{project.date}</span>
                </div>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-lg font-medium text-foreground group-hover:text-muted-foreground transition-colors">
                    {project.title}
                  </h3>
                  <Link
                    href={project.link}
                    className="flex-shrink-0 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={`View ${project.title}`}
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </Link>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {index < projects.length - 1 && (
                  <div className="mt-12 border-t border-border" />
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
