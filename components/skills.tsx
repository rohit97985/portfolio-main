const skillCategories = [
  {
    title: "Languages",
    skills: ["C", "C++", "Java", "Python", "JavaScript"],
  },
  {
    title: "Frameworks",
    skills: ["Spring Boot", "React", "Next.js"],
  },
  {
    title: "Databases",
    skills: ["MySQL", "MongoDB", "PostgreSQL"],
  },
  {
    title: "Tools",
    skills: ["VS Code", "Linux", "Apache", "Postman", "Git"],
  },
  {
    title: "IoT & Embedded",
    skills: ["Arduino", "ESP32", "ESP32-CAM", "Sensors"],
  },
  {
    title: "Core Subjects",
    skills: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-secondary/50">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-[200px_1fr] gap-12">
          <div>
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Skills
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {skillCategories.map((category) => (
              <div key={category.title}>
                <h3 className="text-foreground font-medium mb-4">
                  {category.title}
                </h3>
                <ul className="space-y-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="text-muted-foreground text-sm"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
