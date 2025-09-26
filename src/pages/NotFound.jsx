import { Link } from "react-router-dom";
import Button from "@/components/ui/Button";

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-accent mb-4">404</h1>
          <h2 className="text-3xl font-bold text-ink mb-4">Page Not Found</h2>
          <p className="text-xl text-muted mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="space-y-4">
          <Link to="/">
            <Button size="lg">Go Home</Button>
          </Link>
          <div>
            <Link to="/contact" className="text-accent hover:text-accent/80 transition-colors">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
