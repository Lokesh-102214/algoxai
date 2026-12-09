import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
export default function NotFound() {
  return (
    <div className="page-width text-center py-28">
      <p className="eyebrow justify-center">404 / UNCHARTED TERRITORY</p>
      <h1 className="mb-5">This path leads elsewhere.</h1>
      <p className="text-muted-foreground mb-8">
        Let's get you back to something worth exploring.
      </p>
      <Button asChild variant="outline">
        <Link to="/">
          <ArrowLeft />
          Back to overview
        </Link>
      </Button>
    </div>
  );
}
