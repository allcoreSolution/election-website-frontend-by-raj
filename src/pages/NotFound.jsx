import { Link } from 'react-router-dom';
import { Seo } from '../components/common/ui';
export default function NotFound() {
  return (
    <div className="container-x py-24 text-center">
      <Seo title="Page not found | MatShakti" />
      <h1 className="text-6xl font-extrabold text-orange">404</h1>
      <p className="mt-3 text-lg">This page does not exist.</p>
      <Link to="/" className="btn btn-primary mt-6">Back to home</Link>
    </div>
  );
}
