import { useEffect, useState } from "react";
import { linkProps } from "../lib/utils.js";

const MAX_ALT = 120;

const altText = (post) => post.altText || (post.prunedCaption || post.caption || "").slice(0, MAX_ALT) || "Instagram post";

/** Latest Instagram posts, fetched from a Behold JSON feed on every page load. */
export default function LatestWorks({ feedUrl, profileUrl, count = 6 }) {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState(feedUrl ? "loading" : "error");

  useEffect(() => {
    if (!feedUrl) return;
    const ctrl = new AbortController();
    fetch(feedUrl, { signal: ctrl.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`feed responded ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const latest = data.posts
          .map((p) => ({ ...p, image: p.sizes?.medium?.mediaUrl || p.thumbnailUrl || p.mediaUrl }))
          .filter((p) => p.image)
          .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
          .slice(0, count);
        setPosts(latest);
        setStatus(latest.length ? "ready" : "error");
      })
      .catch((err) => {
        if (!ctrl.signal.aborted) {
          console.error("Instagram feed:", err);
          setStatus("error");
        }
      });
    return () => ctrl.abort();
  }, [feedUrl, count]);

  return (
    <>
      {status === "loading" && (
        <p className="works__status" role="status">
          loading photos...
        </p>
      )}
      {status === "ready" && (
        <ul className="works">
          {posts.map((p) => (
            <li key={p.id}>
              <a className="tile tile--photo" {...linkProps(p.permalink)}>
                <img src={p.image} alt={altText(p)} loading="lazy" decoding="async" />
              </a>
            </li>
          ))}
        </ul>
      )}
      {status !== "loading" && (
        <a className="btn works__more" {...linkProps(profileUrl)}>
          <span className="badge">ig</span>
          <span className="btn__label">See more on Instagram</span>
        </a>
      )}
    </>
  );
}
