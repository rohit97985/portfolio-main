export function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-[200px_1fr] gap-12">
          <div>
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              About
            </h2>
          </div>
          <div className="space-y-6">
            <p className="text-lg text-foreground leading-relaxed">
              I'm a Computer Science Engineering (Internet of Things) student at Noida Institute 
              of Engineering and Technology with a strong foundation in Data Structures and 
              Algorithms. My passion lies in solving complex problems through code and building 
              applications that make a real impact.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              I specialize in full-stack development using React, Next.js, and Spring Boot, 
              with hands-on experience in IoT and embedded systems. I enjoy working on projects 
              that combine software engineering with hardware integration, creating innovative 
              solutions for everyday challenges.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              Currently pursuing my B.Tech (Expected July 2027) with a CGPA of 8.0, I'm actively 
              seeking entry-level opportunities to apply my analytical thinking and coding skills 
              to real-world software and embedded system challenges.
            </p>
            <div className="pt-6">
              <h3 className="text-foreground font-medium mb-4">Education</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-foreground">B.Tech in Computer Science (IoT)</p>
                  <p className="text-sm text-muted-foreground">NIET, Greater Noida | CGPA: 8.0 | Expected 2027</p>
                </div>
                <div>
                  <p className="text-foreground">Higher Secondary School (PCM)</p>
                  <p className="text-sm text-muted-foreground">Sohan Lal Arya Inter College, Jharkhand | 86% | 2022</p>
                </div>
              </div>
            </div>
            <div className="pt-6 flex flex-wrap gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
              >
                LinkedIn
              </a>
              <a
                href="https://leetcode.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
              >
                LeetCode
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
