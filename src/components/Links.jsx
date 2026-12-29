import { linkProps } from "../lib/utils.js";
import { ICONS } from "./icons.js";

export function Featured({ links }) {
  return (
    <ul className="featured">
      {links.map((l) => (
        <li key={l.url + l.label}>
          <a className="btn" {...linkProps(l.url)}>
            <span className="badge">{l.tag}</span>
            <span className="btn__label">{l.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Socials({ links }) {
  return (
    <ul className="socials">
      {links.map((l) => (
        <li key={l.url}>
          <a {...linkProps(l.url)} aria-label={l.label}>
            <span className="socials__icon" aria-hidden="true">
              {ICONS[l.icon] ? (
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d={ICONS[l.icon]} />
                </svg>
              ) : (
                l.tag
              )}
            </span>
            <span className="socials__label">{l.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function OtherLinks({ links }) {
  return (
    <ul className="other">
      {links.map((l) => (
        <li key={l.url + l.label}>
          <a {...linkProps(l.url)}>{l.label}</a>
        </li>
      ))}
    </ul>
  );
}
