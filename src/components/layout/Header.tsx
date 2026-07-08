import { Link, NavLink } from "react-router-dom";
import { BookOpen, Calculator, Cuboid, Menu, Moon, Search, Sun } from "lucide-react";
import { useThemeStore } from "../../store/themeStore";

interface HeaderProps {
  onOpenMenu: () => void;
}

export function Header({ onOpenMenu }: HeaderProps) {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <header className="top-header">
      <button className="icon-button mobile-menu-button" type="button" onClick={onOpenMenu} aria-label="Mở menu">
        <Menu size={20} />
      </button>
      <Link to="/" className="system-brand" aria-label="Về dashboard chính">
        <span className="brand-symbol">RC</span>
        <span>
          <strong>TCVN 5574 RC Lab</strong>
          <small>Digital Twin học kết cấu BTCT</small>
        </span>
      </Link>

      <label className="global-search" aria-label="Tìm kiếm toàn hệ thống">
        <Search size={18} />
        <input placeholder="Tìm dầm, cốt thép, công thức, tiêu chuẩn..." />
        <kbd>Ctrl K</kbd>
      </label>

      <nav className="header-actions" aria-label="Lối tắt">
        <NavLink to="/lab" className="header-tool">
          <Cuboid size={18} />
          <span>3D Lab</span>
        </NavLink>
        <NavLink to="/lesson/beam-flexure-intro" className="header-tool">
          <BookOpen size={18} />
          <span>Formula</span>
        </NavLink>
        <NavLink to="/calculator" className="header-tool">
          <Calculator size={18} />
          <span>Calculator</span>
        </NavLink>
        <button className="icon-button" type="button" onClick={toggleTheme} aria-label="Đổi sáng tối">
          {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
        </button>
      </nav>
    </header>
  );
}
