import { Award, GraduationCap, MapPin } from "lucide-react"
import { education } from "@/content/experience"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { TimelineCard } from "@/components/shared/timeline-card"

export default function EducationSection() {
  return (
    <section id="education" aria-labelledby="education-title" className="bg-background px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <SectionHeading id="education-title" title="Education" icon={GraduationCap} />

        <Reveal>
          <ol className="space-y-8">
            {education.map((item, index) => {
              const isCert = item.type === "certification"
              const TypeIcon = isCert ? Award : GraduationCap
              return (
                <TimelineCard
                  key={item.title}
                  duration={item.duration}
                  points={item.achievements}
                  pointsTitle="Key Achievements:"
                  connector={index !== education.length - 1}
                  header={
                    <>
                      <div className="mb-2 flex items-center">
                        <TypeIcon className="mr-2 h-5 w-5 text-primary" aria-hidden="true" />
                        <span className="text-xs font-medium uppercase tracking-wider text-brand">
                          {isCert ? "Certification" : "Degree"}
                        </span>
                      </div>
                      <h3 className="mb-2 text-xl font-semibold leading-tight text-foreground md:text-2xl">
                        {item.title}
                      </h3>
                      <div className="mb-3 flex items-center text-brand">
                        <MapPin className="mr-2 h-4 w-4" aria-hidden="true" />
                        <span className="font-medium">{item.institution}</span>
                      </div>
                    </>
                  }
                />
              )
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
