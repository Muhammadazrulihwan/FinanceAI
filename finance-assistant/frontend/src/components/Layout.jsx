import { NavLink, Outlet, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import Avatar from "./Avatar";
import Logo from "./Logo";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: "dashboard" },
  { to: "/transactions", label: "Transactions", icon: "payments" },
  { to: "/budget", label: "Budgets", icon: "account_balance_wallet" },
  { to: "/goals", label: "Goals", icon: "savings" },
  { to: "/chat", label: "AI Insights", icon: "smart_toy" },
];

// Mobile bottom nav keeps to 4 slots so icons stay legible on small screens.
const MOBILE_NAV_ITEMS = [
  { to: "/", label: "Home", icon: "home" },
  { to: "/budget", label: "Budget", icon: "pie_chart" },
  { to: "/chat", label: "Chat", icon: "chat" },
  { to: "/goals", label: "Goals", icon: "savings" },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-background text-on-background font-body-md">
      {/* Top bar */}
      <header className="flex justify-between items-center px-margin-mobile md:px-margin-desktop h-20 w-full bg-surface border-b-2 border-ink-black sticky top-0 z-40 shadow-[8px_9px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-sm">
          <Logo size={32} />
          <span className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg font-extrabold text-ink-black">
            FinAI
          </span>
        </div>
        <div className="flex items-center gap-md">
          {user && (
            <span className="hidden sm:block font-label-bold text-label-bold text-on-surface-variant">
              {user.name}
            </span>
          )}
          <Avatar name={user?.name} />
          <button
            type="button"
            onClick={handleLogout}
            className="hidden md:flex items-center gap-xs bg-surface border-2 border-ink-black px-md py-xs neo-shadow-sm active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all font-button-text text-button-text"
          >
            <span className="material-symbols-outlined text-base">logout</span>
            Keluar
          </button>
        </div>
      </header>

      <div className="flex">
        {/* Desktop sidebar */}
        <aside className="h-[calc(100vh-80px)] w-64 hidden md:flex flex-col sticky top-20 left-0 border-r-2 border-ink-black bg-surface p-md gap-sm shadow-[8px_0px_0px_0px_rgba(0,0,0,1)]">
          <span className="font-label-bold text-label-bold text-on-surface-variant uppercase tracking-wider mb-sm px-sm">
            Menu
          </span>
          <nav className="flex flex-col gap-sm">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-sm p-sm rounded-lg font-label-bold text-label-bold transition-transform ${
                    isActive
                      ? "bg-tertiary-container text-on-tertiary-container neo-border shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                      : "text-on-surface hover:bg-surface-variant hover:translate-x-1"
                  }`
                }
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
          <button
            type="button"
            className="mt-auto bg-primary-container text-on-primary-container font-button-text text-button-text p-sm neo-border rounded-full neo-shadow-sm active:shadow-none active:translate-x-1 active:translate-y-1 transition-all flex items-center justify-center gap-xs"
          >
            <span className="material-symbols-outlined">add_circle</span>
            New Analysis
          </button>
        </aside>

        {/* Page content */}
        <main className="flex-1 p-margin-mobile md:p-margin-desktop pb-32 md:pb-margin-desktop overflow-x-hidden">
          <Outlet />
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2 bg-surface border-t-2 border-ink-black md:hidden">
        {MOBILE_NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center p-2 transition-transform active:scale-95 ${
                isActive
                  ? "bg-primary-container text-on-primary-container rounded-full px-4 border-2 border-ink-black"
                  : "text-on-surface-variant"
              }`
            }
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="font-caption text-caption">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
