import { Briefcase, ExternalLink } from "lucide-react"
import { experience } from "@/content/experience"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { TimelineCard } from "@/components/shared/timeline-card"

export default function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-zinc-900 px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <SectionHeading id="experience-title" title="Work Experience" icon={Briefcase} />

        <Reveal>
          <ol className="space-y-8">
            {experience.map((job, index) => (
              <TimelineCard
                key={`${job.company}-${job.title}`}
                duration={job.duration}
                points={job.responsibilities}
                connector={index !== experience.length - 1}
                header={
                  <>
                    <h3 className="mb-1 text-xl font-semibold text-white md:text-2xl">{job.title}</h3>
                    <div className="mb-2 flex items-center text-purple-300">
                      <span className="font-medium">{job.company}</span>
                      {job.website && (
                        <a
                          href={job.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${job.company} website`}
                          className="ml-2 transition-colors hover:text-purple-200"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </>
                }
              />
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
