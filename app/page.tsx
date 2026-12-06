export default function Home() {
  return (
    <main id="main" className="container" style={{ paddingBlockStart: 'calc(var(--header-h) + var(--space-9))', paddingBlockEnd: 'var(--space-9)' }}>
      <h1
        style={{
          fontSize: 'var(--display-size)',
          lineHeight: 'var(--display-height)',
          letterSpacing: 'var(--tracking-tight)',
        }}
      >
        Complex in. Simple out.
      </h1>
      <p style={{ color: 'var(--text-muted)', fontSize: 'var(--body-lg-size)' }}>
        Foundation page. Sections arrive in later steps.
      </p>
    </main>
  );
}
