import { NavLink } from "react-router-dom";
import { BookOpen, Calculator, Cuboid, Home, Menu } from "lucide-react";

interface MobileNavProps {
  onOpenMenu: () => void;
}

export function MobileNav({ onOpenMenu }: MobileNavProps) {
  return (
    <nav className="mobile-bottom-nav" aria-label="Điều hướng mobile">
      <NavLink to="/">
        <Home size={20} />
        <span>Home</span>
      </NavLink>
      <NavLink to="/lesson/beam-flexure-intro">
        <BookOpen size={20} />
        <span>Learn</span>
      </NavLink>
      <NavLink to="/lab">
        <Cuboid size={20} />
        <span>3D Lab</span>
      </NavLink>
      <NavLink to="/calculator">
        <Calculator size={20} />
        <span>Calc</span>
      </NavLink>
      <button type="button" onClick={onOpenMenu}>
        <Menu size={20} />
        <span>More</span>
      </button>
    </nav>
  );
}
