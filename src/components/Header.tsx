import { useState } from "react";
import BrandMark from "./BrandMark";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "next-themes";
import { ArrowUpRight, LogOut, Menu, Moon, Sun, User } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="AlgoXAI home">
      <BrandMark />
      <span>
        AlgoXAI<span className="brand-period">.</span>
      </span>
    </Link>
  );
}
const navItems = [
  { path: "/", label: "Overview" },
  { path: "/visualizations", label: "Explore" },
  { path: "/learning-hub", label: "Learn" },
  { path: "/practice", label: "Practice" },
  { path: "/ai", label: "AI Tutor" },
];
const moreItems = [
  { path: "/product", label: "Platform" },
  { path: "/productivity", label: "Productivity" },
  { path: "/calendar", label: "Contests" },
  { path: "/community", label: "Community" },
  { path: "/how-it-works", label: "How it works" },
  { path: "/about", label: "About" },
];

export default function Header() {
  const { resolvedTheme, setTheme } = useTheme();
  const { user, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              end={item.path === "/"}
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `nav-pill ${isActive ? "is-active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <Button
            variant="ghost"
            size="icon"
            className="theme-toggle"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`}
          >
            <Sun className="hidden dark:block" />
            <Moon className="dark:hidden" />
          </Button>
          <span className="header-divider" />
          <Button asChild variant="ghost" className="sign-in">
            <Link to={user ? "/profile" : "/auth"}>
              {user ? (
                <>
                  <User />
                  My account
                </>
              ) : (
                <>
                  Sign in
                  <ArrowUpRight />
                </>
              )}
            </Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation menu"
                className="menu-toggle"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent className="overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Explore AlgoXAI</SheetTitle>
              </SheetHeader>
              <nav
                aria-label="More navigation"
                className="flex flex-col gap-2 mt-8"
              >
                {[...navItems, ...moreItems].map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `rounded-xl p-3 text-sm ${isActive ? "bg-accent text-primary" : "text-muted-foreground hover:bg-muted"}`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                {user && (
                  <Button
                    variant="ghost"
                    onClick={() => {
                      void signOut();
                      setOpen(false);
                    }}
                  >
                    <LogOut />
                    Sign out
                  </Button>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
