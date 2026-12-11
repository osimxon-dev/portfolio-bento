import { AIFocusCard } from "../components/bento/AIFocusCard";
import { GitHubCard } from "../components/bento/GitHubCard";
import { LocationCard } from "../components/bento/LocationCard";
import { AvailabilityLine } from "../components/bento/ProfileCard";
import { ServicesCard } from "../components/bento/ServicesCard";
import { ContactActions } from "../components/contact/ContactActions";
import { PageHeader } from "../components/layout/PageHeader";
import { Panel, PanelTitle } from "../components/ui/Panel";
import { TagList } from "../components/ui/Tag";
import { profile, stackGroups } from "../data/portfolio";

export function AboutPage() {
  return (
    <>
      <PageHeader label="About" title={profile.name} lead={profile.role} />

      <div className="grid gap-5 md:grid-cols-3">
        <Panel as="section" className="flex flex-col justify-between gap-8 md:col-span-2 sm:p-8">
          <div>
            <AvailabilityLine />
            <p className="mt-6 max-w-[40rem] text-lg leading-relaxed text-fg">{profile.bio}</p>
          </div>
          <ContactActions />
        </Panel>
        <LocationCard />

        <Panel as="section" className="md:col-span-2">
          <PanelTitle>Stack</PanelTitle>
          <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {stackGroups.map((g) => (
              <div key={g.title} className="border-t border-line pt-4">
                <dt className="text-xs text-fg-3">{g.title}</dt>
                <dd className="mt-2">
                  <TagList tags={g.items} />
                </dd>
              </div>
            ))}
          </dl>
        </Panel>
        <ServicesCard />

        <AIFocusCard className="md:col-span-2" />
        <GitHubCard />
      </div>
    </>
  );
}
