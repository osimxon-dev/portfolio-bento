import { LocationCard } from "../components/bento/LocationCard";
import { SocialCard } from "../components/bento/SocialCard";
import { ContactForm } from "../components/contact/ContactForm";
import { PageHeader } from "../components/layout/PageHeader";
import { Panel, PanelTitle } from "../components/ui/Panel";

export function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact"
        title="Tell me about your project"
        lead="Write a few lines about what you're building. I work from Samarkand on UTC+5, so check my local time before you expect a reply."
      />
      <div className="grid gap-5 md:grid-cols-3">
        <Panel as="section" className="md:col-span-2 sm:p-8">
          <PanelTitle>Send a message</PanelTitle>
          <div className="mt-6">
            <ContactForm />
          </div>
        </Panel>
        <div className="flex flex-col gap-5">
          <LocationCard />
          <SocialCard columns={1} />
        </div>
      </div>
    </>
  );
}
