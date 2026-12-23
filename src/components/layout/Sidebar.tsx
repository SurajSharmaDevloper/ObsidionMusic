import { NavLink } from "react-router-dom";

import {
  House,
  MagnifyingGlass,
  Compass,
  Books,
  Heart,
  ClockCounterClockwise,
  UserCircle,
  Gear,
  ShieldCheck,
} from "@phosphor-icons/react";

import { useAuth } from "@/context/AuthContext";
import Logo from "@/components/common/Logo";

const Sidebar = () => {
  const { isAdmin } = useAuth();

  const navigation = [
    { label: "Home", path: "/", icon: House },
    { label: "Search", path: "/search", icon: MagnifyingGlass },
    { label: "Explore", path: "/explore", icon: Compass },
    { label: "Your Library", path: "/library", icon: Books },
  ];

  const personalNavigation = [
    { label: "Liked Songs", path: "/liked-songs", icon: Heart },
    {
      label: "Recently Played",
      path: "/recently-played",
      icon: ClockCounterClockwise,
    },
  ];

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-border bg-sidebar px-4 py-6 lg:flex">
      <div className="mb-9 px-2">
        <Logo />
      </div>

      <nav className="flex flex-col gap-1">
        {navigation.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-elevated text-accent"
                  : "text-text-secondary hover:bg-elevated hover:text-text-primary"
              }`
            }
          >
            <Icon size={21} weight="regular" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="my-6 border-t border-border" />

      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
        Your Collection
      </p>

      <nav className="flex flex-col gap-1">
        {personalNavigation.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                isActive
                  ? "bg-elevated text-accent"
                  : "text-text-secondary hover:bg-elevated hover:text-text-primary"
              }`
            }
          >
            <Icon size={21} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-1 border-t border-border pt-4">
        <NavLink
          to="/profile"
          className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-text-secondary hover:bg-elevated hover:text-text-primary"
        >
          <UserCircle size={21} />
          Profile
        </NavLink>

        {/* Admin option immediately after Profile */}
        {isAdmin && (
          <NavLink
            to="/admin/users"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                isActive
                  ? "bg-elevated text-accent"
                  : "text-text-secondary hover:bg-elevated hover:text-text-primary"
              }`
            }
          >
            <ShieldCheck size={21} />
            Admin Panel
          </NavLink>
        )}

        <NavLink
          to="/settings"
          className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-text-secondary hover:bg-elevated hover:text-text-primary"
        >
          <Gear size={21} />
          Settings
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
