export default function TopBar({ handle, theme, onToggleTheme }) {
  return (
    <header className="bar">
      <div className="bar__dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <span className="bar__title">~/{handle} — zsh</span>
      <button
        className="btn btn--icon"
        type="button"
        onClick={onToggleTheme}
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      >
        <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
      </button>
    </header>
  );
}
