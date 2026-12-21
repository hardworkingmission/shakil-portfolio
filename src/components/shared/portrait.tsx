import Image from "next/image";
import { icons } from "./icons";

const badges = [
  ["layers", "Full Stack", "React / Next.js"],
  ["server", "Backend", "Java / NestJS"],
  ["shield", "IAM & CIAM", "OAuth / OIDC"],
  ["cloud", "Cloud Engineering", "AWS / Kubernetes"],
] as const;

export function Portrait({
  badgesVisible = true,
}: {
  badgesVisible?: boolean;
}) {
  return (
    <div className="portrait-board">
      <div className="portrait-frame">
        <Image
          src="/images/portrait.webp"
          alt="Portrait of Shakil Shaikh"
          fill
          sizes="(min-width: 768px) 370px, 260px"
          fetchPriority="high"
          loading="eager"
          quality={85}
        />
      </div>
      {badgesVisible && (
        <ul className="portrait-badges">
          {badges.map(([icon, name, detail]) => {
            const Icon = icons[icon];
            return (
              <li className="card portrait-badge" key={name}>
                <Icon size={19} aria-hidden />
                <div>
                  {name}
                  <small>{detail}</small>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
