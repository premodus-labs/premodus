import { ButtonLink } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { SectionTransition } from "@/components/ui/section-transition";
import { Text } from "@/components/ui/text";
import { projects } from "@/lib/constants/projects";
import { HomeHero } from "@/features/home/home-hero";
import { FeaturedWork } from "@/features/home/featured-work";


const services = [
  {
    label: "Software Development",
    title: "Built to hold up under real use",
    description:
      "We build for heavy traffic, messy data and poor connections, and test for all three before launch.",
    video: "/media/card-software-development.mp4",
  },
  {
    label: "Cybersecurity",
    title: "Threat models built for the environment, not the framework.",
    description:
      "Threats, network conditions and the software in use vary by environment, and generic frameworks do not account for that. Our assessments start from the client's own setup.",
    video: "/media/card-cybersecurity.mp4",
  },
  {
    label: "Digital Transformation",
    title: "Change that fits how people work.",
    description:
      "We start with how the organisation runs today, then plan the technology around it.",
    video: "/media/card-digital-transformation.mp4",
  },
] as const;

export function HomePage() {
  return (
    <>
      <HomeHero services={services} />

      <SectionTransition animateOnView={false} className="bg-surface">
        <FeaturedWork projects={projects.slice(0, 3)} />
      </SectionTransition>

      <SectionTransition className="px-5 py-section text-center md:px-page">
        <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-6">
          <ScrollReveal>
            <Text as="h2" variant="h2">
              Need something built?
            </Text>
            <Text variant="body">
              We start with the problem so we can build what it needs.
            </Text>
          </ScrollReveal>
          <ScrollReveal delay={0.24} className="mt-4 w-full md:mt-0">
            <div className="flex w-full flex-wrap justify-center gap-4">
              <ButtonLink href="/contact" className="w-full md:w-auto">
                Get in touch
              </ButtonLink>
            </div>
          </ScrollReveal>
        </div>
      </SectionTransition>
    </>
  );
}
