import { experience } from "@/content/profile";
import { Tags } from "@/components/shared/ui";

export function Timeline({ compact = false }: { compact?: boolean }) {
  const roles = compact ? experience.slice(0, 2) : experience;
  return (
    <ol className="timeline">
      {roles.map(
        ({ role, employer, location, dates, contributions, stack }) => (
          <li className="card pad stack" key={employer}>
            <div className="timeline-top">
              <h3>{role}</h3>
              <span className="mono">{dates}</span>
            </div>
            <p>
              {employer} · {location}
            </p>
            <ul className="bullet-list">
              {contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {stack.length > 0 && <Tags items={stack} />}
          </li>
        ),
      )}
    </ol>
  );
}
