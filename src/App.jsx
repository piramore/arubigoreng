import { SITE } from "./content.js";
import Profile from "./components/Hero.jsx";
import { Featured, Socials, OtherLinks } from "./components/Links.jsx";
import LatestWorks from "./components/Projects.jsx";
import Gear from "./components/Gear.jsx";
import Section from "./components/Section.jsx";
import Tabs from "./components/Tabs.jsx";

const TABS = [
  { id: "socials", label: "socials" },
  { id: "works", label: "works" },
  { id: "gear", label: "gear" },
  { id: "links", label: "links" },
];

export default function App() {
  return (
    <main className="page">
      <Profile site={SITE} />

      <Featured links={SITE.featured} />

      <Tabs tabs={TABS} />

      <Section id="socials" title="my socials">
        <Socials links={SITE.socials} />
      </Section>

      <Section id="works" title="latest works">
        <LatestWorks {...SITE.instagram} />
      </Section>

      <Section id="gear" title="gear list">
        <Gear groups={SITE.gear} />
      </Section>

      <Section id="links" title="other links">
        <OtherLinks links={SITE.otherLinks} />
      </Section>

      <footer className="foot">
        © {new Date().getFullYear()} {SITE.name} · made with pixels
      </footer>
    </main>
  );
}
