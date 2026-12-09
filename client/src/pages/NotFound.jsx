import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="text-center py-5">
      <h1 className="display-4">404</h1>
      <p className="text-muted">La página que buscas no existe.</p>
      <Button as={Link} to="/">Volver al inicio</Button>
    </div>
  );
}
