import type { CSSProperties } from "react";
import { A } from "@/components/core/A";
import { Icon } from "@/components/core/Icon";
import { vars } from "@/components/core/Sections";
import { DEMOS } from "@/lib/site/demos";
import { Photo, hasPhoto } from "./Photo";

/** Homepage section 13: a small live picture of each demo website, in its own colours, not a stored screenshot */
export const DemoCards = () => (
  <div className="g3 demo-cards">
    {DEMOS.map((d, i) => (
      <article key={d.id} className="demo-card reveal" style={vars({ "--d": i })}>
        <div className="mini-site" aria-hidden="true" style={{ "--m": d.c.main, "--ms": d.c.soft, "--md": d.c.dark, "--mr": `${Math.min(d.radius, 10)}px` } as CSSProperties}>
          <div className="ms-nav"><b>{d.name}</b><i></i><i></i><em>Book online</em></div>
          <div className={`ms-hero ms-${d.id}`}><div><strong>{d.h1}</strong><em>See appointment times</em></div>{hasPhoto(d.photo) ? <Photo src={[d.photo[0], ""]} sizes="200px" /> : <span></span>}</div>
          <div className="ms-row">{d.treat.items.slice(0, 3).map(([t]) => <span key={t}>{t}</span>)}</div>
        </div>
        <h3>{d.kind}</h3><p>{d.card}</p>
        <A className="btn btn-ghost" href={`/demo/${d.id}/`} data-demo={d.id}>View demo<span className="sr"> website: {d.kind}</span><Icon name="arrow" /></A>
      </article>
    ))}
  </div>
);
