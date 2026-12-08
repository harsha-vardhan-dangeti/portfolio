import { Fragment, useId } from 'react';

const pad = n => String(n).padStart(2, '0');

// A project's architecture as columns (where the code runs) joined by labelled
// arrows, then a numbered walk through one real flow. Built in HTML rather than
// an image so it stays sharp, themeable and readable by screen readers.
export default function Architecture({ title, architecture }) {
  const id = useId();
  const { lanes, links, flow } = architecture;

  return (
    <figure className="arch" aria-labelledby={id}>
      <figcaption id={id} className="arch-cap">How {title} works</figcaption>

      <div className="arch-diagram">
        {lanes.map((lane, i) => (
          <Fragment key={lane.name}>
            {i > 0 && (
              <div className="arch-link">
                <span className="arch-link-label">{links[i - 1]}</span>
                <span className="arch-arrow" aria-hidden="true" />
              </div>
            )}
            <div className="arch-lane">
              <h4 className="arch-lane-name">{lane.name}</h4>
              <ul className="arch-nodes">
                {lane.nodes.map(n => (
                  <li key={n.name} className="arch-node">
                    <strong>{n.name}</strong>
                    <span>{n.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Fragment>
        ))}
      </div>

      <ol className="arch-flow">
        {flow.map((step, i) => (
          <li key={i}>
            <span className="arch-step" aria-hidden="true">{pad(i + 1)}</span>
            <p>{step}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
