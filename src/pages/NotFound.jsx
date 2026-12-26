import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section center" style={{ paddingTop: '10rem', minHeight: '70vh' }}>
      <div className="container">
        <span className="eyebrow">Error 404</span>
        <h1>This page wandered off</h1>
        <div className="divider" />
        <p style={{ marginBottom: '2rem' }}>The page you are looking for does not exist or has moved.</p>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </div>
    </section>
  );
}
