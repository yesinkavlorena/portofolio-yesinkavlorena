import { useState } from "react";
import { techGroups } from "../data";

// Nama teknologi -> file logo di folder public. SQL sengaja tidak ada: tampil sebagai kotak singkatan.
const logos = {
  Python: "/py.png",
  Pandas: "/pandas.png",
  JavaScript: "/javascript.png",
  React: "/react.webp",
  PHP: "/php.png",
  Laravel: "/laravel.png",
  MySQL: "/mysql.png",
  Kotlin: "/kotlin.png",
  Git: "/git.png",
};

function TechItem({ name, mono }) {
  const [failed, setFailed] = useState(false);
  const src = logos[name];
  return (
    <li>
      {src && !failed ? (
        <span className="logo">
          <img src={src} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} />
        </span>
      ) : (
        <span>{mono}</span>
      )}
      {name}
    </li>
  );
}

export default function TechGroups() {
  return (
    <div className="tgroups">
      {techGroups.map((g) => (
        <article className="tgroup" key={g.group}>
          <h3>{g.group}</h3>
          <ul>
            {g.items.map(([name, mono]) => (
              <TechItem key={name} name={name} mono={mono} />
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}