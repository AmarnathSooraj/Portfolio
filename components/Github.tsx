import GithubContributions from "@/components/GithubContributions";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";

export default function Github() {
  return (
    <Section
      id="github"
      index="06"
      label="Open source"
      title="Consistency, in green."
      description="A year of commits, side projects and community contributions - pulled straight from GitHub."
      className="border-t border-ink/20"
    >
      <Reveal>
        <GithubContributions />
      </Reveal>
    </Section>
  );
}
