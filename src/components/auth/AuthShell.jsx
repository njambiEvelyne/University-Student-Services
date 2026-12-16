/**
 * AuthShell — shared outer layout for the login and signup pages.
 * Renders the university topbar, a centred card area, and the page footer.
 */
function AuthShell({ children, cardClass = '' }) {
  return (
    <div className="login-page">
      <header className="login-topbar">
        <span
          className="login-topbar-brand"
          aria-label="Kisii University Student Services Portal"
        >
          <span className="login-topbar-icon" aria-hidden="true">KU</span>
          <span>Kisii University</span>
        </span>
      </header>

      <main className="login-body" id="main-content">
        <div className={`login-card${cardClass ? ` ${cardClass}` : ''}`}>
          {children}
        </div>
      </main>

      <footer className="login-footer">
        <p>&copy; 2026 Kisii University &mdash; Student Services Portal</p>
      </footer>
    </div>
  )
}

export default AuthShell
