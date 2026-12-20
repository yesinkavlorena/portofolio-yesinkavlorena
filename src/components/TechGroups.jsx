import { techGroups } from "../data";

export default function TechGroups() {
  return (
    <div className="tgroups">
      {techGroups.map((g) => (
        <article className="tgroup" key={g.group}>
          <h3>{g.group}</h3>
          <ul>
            {g.items.map(([name, mono]) => (
              <li key={name}><span>{mono}</span>{name}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}