import { ArrowDown } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-20">
      <div className="max-w-5xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-center gap-12 md:gap-16">
          <div className="flex-1">
            <p className="text-muted-foreground text-sm mb-4">Hello, I'm</p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight text-foreground mb-6 text-balance">
              Rohit Kumar Singh
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-light mb-6">
              Software Developer & IoT Enthusiast
            </p>
            <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed mb-12">
              Computer Science Engineering student with strong knowledge of Data Structures 
              and Algorithms. Passionate about building full-stack applications and IoT-based 
              solutions that solve real-world problems.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="#projects"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:bg-primary/90 transition-colors"
              >
                View Projects
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 border border-border text-foreground text-sm font-medium rounded-md hover:bg-secondary transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>
          <div className="flex-shrink-0">
            <div className="relative w-64 h-80 md:w-72 md:h-96 rounded-2xl overflow-hidden border border-border">
              <Image
                src="/profile.png"
                alt="Rohit Kumar Singh"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        </div>
        <div className="mt-16 flex items-center gap-2 text-muted-foreground">
          <ArrowDown className="w-4 h-4 animate-bounce" />
          <span className="text-sm">Scroll to explore</span>
        </div>
      </div>
    </section>
  )
}
