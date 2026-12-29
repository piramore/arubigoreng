function Avatar({ palette, pixels }) {
  const w = Math.max(...pixels.map((r) => r.length));
  return (
    <svg className="avatar" viewBox={`0 0 ${w} ${pixels.length}`} role="img" aria-label="Pixel avatar">
      {pixels.flatMap((row, y) =>
        [...row].map((ch, x) =>
          palette[ch] ? <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={palette[ch]} /> : null
        )
      )}
    </svg>
  );
}

export default function Profile({ site }) {
  return (
    <header className="profile">
      <Avatar {...site.avatar} />
      <p className="profile__handle">@{site.handle}</p>
      <h1 className="profile__name">{site.name}</h1>
      <p className="profile__bio">{site.bio}</p>
      <p className="profile__status">
        <span className="dot" aria-hidden="true" />
        {site.status}
      </p>
      {site.location && <p className="profile__status">📍 {site.location}</p>}
      {site.headline && <p className="note">{site.headline}</p>}
    </header>
  );
}
