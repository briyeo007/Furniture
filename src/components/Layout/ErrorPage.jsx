// Shown if a page fails to load, for example when the connection drops.
export default function ErrorPage() {
  return (
    <section className="wrap section section--last">
      <h1 className="h2">This page didn’t load</h1>
      <p style={{ margin: "16px 0 32px" }}>Check your connection, then try again.</p>
      <button type="button" className="btn" onClick={() => window.location.reload()}>Reload page</button>
    </section>
  );
}
