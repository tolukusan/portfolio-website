import { skillGroups } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import { categoryIcons } from "./icons";

type Tone = (typeof skillGroups)[number]["tone"];

const swatchClasses: Record<Tone, string> = {
  yellow: "bg-yellow",
  orange: "bg-orange",
  mint: "bg-mint",
  sky: "bg-sky",
};

// The light feature strip: one column per skill group.
export default function SkillsSection() {
  return (
    <section id="skills" className="band border-b-3 border-ink bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:py-24 lg:px-8 lg:py-32">
        <SectionHeading title="Skills" note="colour notes" />

        {/* 3px ink gaps on an ink background draw the grid lines, for any
            number of groups */}
        <div className="mt-12 grid grid-cols-1 gap-[3px] border-y-3 border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => {
            const Icon = categoryIcons[group.icon];
            return (
            <div key={group.label} className="flex flex-col gap-5 bg-white px-0 py-8 sm:px-6">
              <span
                aria-hidden="true"
                data-icon={group.icon}
                className={`flex h-14 w-14 items-center justify-center rounded-brutal-sm border-3 border-ink text-ink ${swatchClasses[group.tone]}`}
              >
                <Icon className="h-8 w-8" />
              </span>
              <h3 className="font-display text-2xl font-bold">{group.label}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    data-tone={group.tone}
                    className="inline-flex items-center gap-2 rounded-brutal-sm border-3 border-ink bg-white py-1 pl-1.5 pr-3 font-mono text-xs font-medium"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-3 w-3 rounded-sm border-2 border-ink ${swatchClasses[group.tone]}`}
                    />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
