import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { clsx } from "clsx";
import { Header } from "./Header";
import { MobileNav } from "./MobileNav";
import { Sidebar } from "./Sidebar";
import { useModelStore } from "../../store/modelStore";
import { useThemeStore } from "../../store/themeStore";

export function AppShell() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useThemeStore((state) => state.theme);
  const isFullscreenLab = useModelStore((state) => state.isFullscreenLab);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.body.classList.toggle("drawer-open", drawerOpen);
    return () => document.body.classList.remove("drawer-open");
  }, [drawerOpen]);

  return (
    <div className={clsx("app-shell", isFullscreenLab && "lab-fullscreen-active")}>
      <Sidebar open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <div className="app-main-frame">
        <Header onOpenMenu={() => setDrawerOpen(true)} />
        <main className="app-content" aria-live="polite">
          <Outlet />
        </main>
      </div>
      <MobileNav onOpenMenu={() => setDrawerOpen(true)} />
    </div>
  );
}
