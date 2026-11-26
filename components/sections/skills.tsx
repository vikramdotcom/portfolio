import { Cpu } from "lucide-react"
import { skills } from "@/content/skills"
import { icons } from "@/lib/icons"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"

export default function SkillsSection() {
  const coreSkills = skills.filter((skill) => skill.core)

  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-background px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="skills-title"
          title="Skills & Technologies"
          description="Technologies I work with to bring ideas to life"
        />

        <Reveal>
          <ul className="mb-16 grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-5">
            {skills.map((skill, index) => {
              const Icon = icons[skill.icon]
              return (
                <li key={skill.name}>
                  <Card className="group relative h-full overflow-hidden border border-border bg-card/50 backdrop-blur-sm transition-all duration-500 hover:-translate-y-3 hover:border-foreground/20 hover:bg-muted/50 hover:shadow-2xl hover:shadow-blue-500/20">
                    <CardContent className="p-8 text-center">
                      <div className="relative mb-4 flex justify-center">
                        <div
                          className={`${skill.color} transition-all duration-500 group-hover:rotate-12 group-hover:scale-125 motion-safe:animate-float`}
                          style={{ animationDelay: `${index * 0.1}s` }}
                        >
                          <Icon className="h-10 w-10" aria-hidden="true" />
                        </div>
                      </div>
                      <h3 className="text-sm font-semibold text-foreground/80 transition-colors duration-300 group-hover:text-foreground">
                        {skill.name}
                      </h3>
                      <div className="mx-auto mt-2 h-0.5 w-0 bg-gradient-to-r from-blue-400 to-cyan-400 transition-all duration-500 group-hover:w-full" />
                    </CardContent>
                  </Card>
                </li>
              )
            })}
          </ul>
        </Reveal>

        <Reveal>
          <Card className="relative overflow-hidden border border-border bg-card/30 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2 text-2xl text-foreground">
                <Cpu
                  className="h-6 w-6 text-blue-600 motion-safe:animate-pulse dark:text-blue-400"
                  aria-hidden="true"
                />
                Core Technologies
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                The foundation of my development stack
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-wrap justify-center gap-4">
                {coreSkills.map((skill, index) => {
                  const Icon = icons[skill.icon]
                  return (
                    <li key={skill.name}>
                      <Badge
                        variant="secondary"
                        className="cursor-default border border-border bg-muted/50 px-4 py-2 text-sm font-medium text-foreground/80 transition-all duration-300 hover:scale-110 hover:border-blue-400 hover:bg-blue-600 hover:text-white motion-safe:animate-bounce-slow"
                        style={{ animationDelay: `${index * 0.2}s` }}
                      >
                        <Icon className={`mr-2 h-4 w-4 ${skill.color}`} aria-hidden="true" />
                        {skill.name}
                      </Badge>
                    </li>
                  )
                })}
              </ul>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}
