import { achievements } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import SplitBand from "./SplitBand";

// Achievements and teaching.
export default function AchievementsSection() {
  return (
    <SplitBand
      id="achievements"
      staging={{ pose: "wave", how: "stand", side: "right" }}
      className="bg-white"
    >
      <SectionHeading title="Achievements" />
      <ul className="mt-10 flex flex-col gap-6">
        {achievements.map((item) => (
          <li
            key={item.title}
            className="rounded-brutal border-3 border-ink bg-cream p-5 shadow-brutal-sm"
          >
            <p className="font-mono text-xs uppercase tracking-wider text-ink/70">
              {item.year}
            </p>
            <h3 className="mt-1 font-display text-xl font-bold">{item.title}</h3>
            <p className="mt-2 max-w-xl text-base text-ink/80">{item.detail}</p>
          </li>
        ))}
      </ul>
    </SplitBand>
  );
}
