"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="error-page">
      <h1>Let’s try that again.</h1>
      <p>We couldn’t load this page. Please retry in a moment.</p>
      <button className="button button-green" onClick={reset}>
        Try Again
      </button>
    </section>
  );
}
