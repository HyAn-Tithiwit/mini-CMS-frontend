import { Link } from "react-router";
import { ChevronRight } from "lucide-react";

export function Breadcrumb() {
  return (
    <nav className="flex items-center gap-2 text-sm text-muted-foreground py-4">
      <Link to="/" className="hover:text-foreground transition-colors">
        Home
      </Link>
      <ChevronRight className="w-4 h-4" />
      <Link to="/technology" className="hover:text-foreground transition-colors">
        Technology
      </Link>
      <ChevronRight className="w-4 h-4" />
      <span className="text-foreground">Article</span>
    </nav>
  );
}
