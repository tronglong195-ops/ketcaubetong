import { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import { ChevronLeft, Search, X } from "lucide-react";
import { navigationGroups, navigationItems } from "../../app/config/navigation";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredItems = useMemo(
    () =>
      navigationItems.filter((item) => {
        if (!normalizedQuery) return true;
        return item.label.toLowerCase().includes(normalizedQuery);
      }),
    [normalizedQuery],
  );

  return (
    <>
      <aside className={`sidebar ${collapsed ? "is-collapsed" : ""} ${open ? "is-open" : ""}`}>
        <div className="sidebar-head">
          <div className="sidebar-title">
            <span>Engineering Map</span>
            <strong>TCVN 5574:2018</strong>
          </div>
          <button className="icon-button sidebar-close" type="button" onClick={onClose} aria-label="Đóng menu">
            <X size={18} />
          </button>
          <button
            className="icon-button sidebar-collapse"
            type="button"
            onClick={() => setCollapsed((value) => !value)}
            aria-label={collapsed ? "Mở rộng sidebar" : "Thu gọn sidebar"}
            title={collapsed ? "Mở rộng" : "Thu gọn"}
          >
            <ChevronLeft size={18} />
          </button>
        </div>

        <label className="sidebar-search">
          <Search size={16} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Lọc chương..." />
        </label>

        <nav className="sidebar-nav" aria-label="Chương bài">
          {navigationGroups.map((group) => {
            const groupItems = filteredItems.filter((item) => item.group === group.id);
            if (groupItems.length === 0) return null;
            return (
              <section key={group.id} className="nav-group" aria-label={group.label}>
                <span className="nav-group-label">{group.label}</span>
                {groupItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink key={item.id} to={item.href} className="nav-item" onClick={onClose} title={item.label}>
                      <Icon size={18} />
                      <span className="nav-copy">
                        <strong>{item.label}</strong>
                        <span className="progress-track" aria-hidden="true">
                          <span style={{ width: `${item.progress}%` }} />
                        </span>
                      </span>
                      <em>{item.progress}%</em>
                    </NavLink>
                  );
                })}
              </section>
            );
          })}
        </nav>
      </aside>
      <button className={`drawer-backdrop ${open ? "is-open" : ""}`} type="button" onClick={onClose} aria-label="Đóng menu" />
    </>
  );
}
