/* eslint-disable @next/next/no-html-link-for-pages */
function ErrorPage() {
  return (
    <div style={{ minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem", textAlign: "center" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Something went wrong</h1>
      <a href="/" style={{ color: "#1a2744", textDecoration: "underline" }}>Back to Home</a>
    </div>
  );
}

ErrorPage.getInitialProps = () => {
  return {};
};

export default ErrorPage;
