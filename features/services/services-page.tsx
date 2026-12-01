import { CallToAction } from "@/components/ui/call-to-action";
import { ButtonLink } from "@/components/ui/button";
import { SectionTransition } from "@/components/ui/section-transition";
import { Text } from "@/components/ui/text";

const services = [
  {
    title: "Software development",
    media: "/media/card-software-development.mp4",
    description:
      "We design and build software: web applications, cross-platform mobile apps, and integrations that connect existing systems. Design and engineering happen in one team, from scoping through launch.",
    deliverables: [
      "Scoping and requirements gathering",
      "UI/UX design: wireframes, visual design and a clickable prototype",
      "Design system: components, styles and usage guidelines",
      "Web applications",
      "Cross-platform mobile applications (Android and iOS from one codebase)",
      "Backend and API development",
      "Third-party integrations (mobile money, payments, SMS, existing and legacy systems)",
      "Data migration",
      "Testing and security review",
      "Deployment and launch",
      "Maintenance and support for software we build",
    ],
  },
  {
    title: "Cybersecurity",
    media: "/media/card-cybersecurity.mp4",
    description:
      "We assess and strengthen the security of an organization’s systems, applications, and practices. We find weak spots, explain them in plain terms, and guide the client through fixing them.",
    deliverables: [
      "Security assessment: systems, infrastructure and controls",
      "Vulnerability assessment and penetration testing for web and mobile applications",
      "Findings report: prioritised risks with remediation steps",
      "Guided remediation: review of the client's fixes and retesting, with an updated report",
      "Secure architecture and configuration review",
      "Security policy and process",
      "Incident response plan",
      "Team security training",
    ],
  },
  {
    title: "Digital transformation",
    media: "/media/card-digital-transformation.mp4",
    description:
      "We help organisations move their operations onto digital systems. We assess how work gets done today, advise on the tools and technology, and plan the change, so the tools we recommend fit the organisation.",
    deliverables: [
      "Current-state assessment: existing processes, tools and data",
      "Digital strategy: priorities, roadmap and costed options",
      "Process mapping and redesign",
      "Technology and vendor selection",
      "System architecture and integration design",
      "Implementation planning",
      "Change management plan and staff training",
      "Post-implementation review",
    ],
  },
] as const;

export function ServicesPage() {
  return (
    <div className="bg-surface text-inverse">
      <SectionTransition className="px-5 pt-header-t pb-header-b md:px-page">
        <Text
          as="h1"
          variant="h2"
          className="mx-auto w-full !text-inverse sm:text-display md:text-heading-1"
        >
          Three Services, Built for the Conditions They'll Be Used In.
        </Text>
      </SectionTransition>

      <SectionTransition className="px-5 pb-section md:px-page">
        <div className="mx-auto flex w-full flex-col gap-major">
          {services.map((service) => (
            <article
              key={service.title}
              id={service.title.replaceAll(" ", "-")}
              className="grid min-h-[560px] grid-cols-1 bg-transparent text-inverse lg:grid-cols-2 lg:overflow-hidden lg:rounded-lg lg:bg-canvas lg:text-ink-strong"
            >
              <video
                className="aspect-[3/4] w-full max-w-[600px] rounded-sm object-cover"
                src={service.media}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label={`${service.title} animation`}
              />
              <div className="mt-6 text-inverse lg:mt-0 lg:flex lg:items-center lg:px-major lg:py-major lg:text-ink-strong">
                <div className="max-w-md">
                  <Text
                    as="h3"
                    variant="h3"
                    className="!text-inverse lg:!text-ink-strong"
                  >
                    {service.title}
                  </Text>
                  <Text
                    variant="body"
                    className="mt-4 !text-inverse/75 lg:!text-ink-medium"
                  >
                    {service.description}
                  </Text>
                  <Text
                    variant="h4"
                    className="mt-6 block !text-inverse lg:!text-ink-strong"
                  >
                    Deliverables
                  </Text>
                  <ul className="mt-3 flex list-disc flex-col gap-1 pl-4">
                    {service.deliverables.map((deliverable) => (
                      <li key={deliverable}>
                        <Text
                          variant="body"
                          className="!text-inverse/75 lg:!text-ink-medium"
                        >
                          {deliverable}
                        </Text>
                      </li>
                    ))}
                  </ul>
                  <ButtonLink
                    href="/contact"
                    className="mt-6 w-full !bg-inverse !text-surface lg:w-auto lg:!bg-surface lg:!text-inverse"
                  >
                    Get in touch
                  </ButtonLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </SectionTransition>

      <CallToAction
        variant="inverse"
        fullWidthButtonOnMobile
        title="Start with a conversation, not a commitment."
        description="Tell us what you’re dealing with."
      />
    </div>
  );
}
