import { NavLink } from "react-router-dom";
import PropTypes from "prop-types";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Menu,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  company,
  productCategories,
  uiStrings,
} from "@/data/products";
import { getLucideIcon } from "@/lib/icons";

const NAV_LINK_AFTER_PRODUCTS = [
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: uiStrings.contact, href: "/contact" },
];

/**
 * Skip link + sticky navigation with desktop dropdown and mobile sheet.
 * @returns {JSX.Element}
 */
export function Navbar() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-blueprint-navy focus:shadow-md"
      >
        {uiStrings.skipToContent}
      </a>
      <header className="sticky top-0 z-50 w-full border-b border-blueprint-border bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <NavLink
            to="/"
            className="flex flex-col leading-tight"
            aria-label={`${company.name} home`}
          >
            <span className="text-lg font-bold text-blueprint-navy">
              {company.shortName}
            </span>
            <span className="text-sm font-normal text-blueprint-cyan">
              Plastics &amp; Packaging
            </span>
          </NavLink>

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary"
          >
            <NavigationMenu>
              <NavigationMenuList className="flex flex-wrap items-center gap-1">
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <NavLink
                      to="/"
                      className={({ isActive }) =>
                        cn(
                          navigationMenuTriggerStyle,
                          isActive && "bg-accent/60",
                        )
                      }
                      end
                    >
                      Home
                    </NavLink>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger aria-label={uiStrings.productsNav}>
                    {uiStrings.productsNav}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[min(100vw-2rem,32rem)] gap-3 p-4 md:grid-cols-1 lg:w-[36rem]">
                      {productCategories.map((category) => {
                        const Icon = getLucideIcon(category.iconName);
                        return (
                          <li key={category.id}>
                            <NavigationMenuLink asChild>
                              <NavLink
                                to={category.path}
                                className={cn(
                                  "flex select-none flex-row gap-4 rounded-md p-3 outline-none transition-colors hover:bg-accent focus:bg-accent",
                                )}
                              >
                                <Icon
                                  className="h-12 w-12 shrink-0 text-blueprint-cyan"
                                  aria-hidden
                                />
                                <div className="space-y-1">
                                  <div className="text-sm font-semibold text-blueprint-navy">
                                    {category.name}
                                  </div>
                                  <p className="line-clamp-2 text-sm leading-snug text-blueprint-muted">
                                    {category.shortDescription}
                                  </p>
                                </div>
                              </NavLink>
                            </NavigationMenuLink>
                          </li>
                        );
                      })}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {NAV_LINK_AFTER_PRODUCTS.map((item) => (
                  <NavigationMenuItem key={item.href}>
                    <NavigationMenuLink asChild>
                      <NavLink
                        to={item.href}
                        className={({ isActive }) =>
                          cn(navigationMenuTriggerStyle, isActive && "bg-accent/60")
                        }
                      >
                        {item.label}
                      </NavLink>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
              <NavigationMenuViewport />
            </NavigationMenu>

            <Button asChild variant="navy" className="ml-4 shrink-0" size="default">
              <NavLink to="/contact">{uiStrings.requestQuote}</NavLink>
            </Button>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <Button asChild variant="navy" size="sm">
              <NavLink to="/contact">{uiStrings.requestQuote}</NavLink>
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-blueprint-border"
                  aria-label={uiStrings.openMenu}
                >
                  <Menu className="h-5 w-5" aria-hidden />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[min(100vw-2rem,24rem)]">
                <SheetHeader>
                  <SheetTitle className="text-left">{company.name}</SheetTitle>
                </SheetHeader>
                <nav
                  className="mt-6 flex flex-col gap-2"
                  aria-label="Mobile primary"
                >
                  <SheetClose asChild>
                    <NavLink
                      className={({ isActive }) =>
                        cn(
                          "rounded-md px-3 py-2 text-base font-medium",
                          isActive
                            ? "bg-accent text-accent-foreground"
                            : "text-blueprint-navy hover:bg-accent/70",
                        )
                      }
                      to="/"
                      end
                    >
                      Home
                    </NavLink>
                  </SheetClose>
                  <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-blueprint-muted">
                    {uiStrings.productsNav}
                  </div>
                  {productCategories.map((category) => (
                    <SheetClose asChild key={category.id}>
                      <NavLink
                        className={({ isActive }) =>
                          cn(
                            "rounded-md px-3 py-2 text-sm",
                            isActive
                              ? "bg-accent text-accent-foreground"
                              : "text-blueprint-slate hover:bg-accent/70",
                          )
                        }
                        to={category.path}
                      >
                        {category.name}
                      </NavLink>
                    </SheetClose>
                  ))}
                  {NAV_LINK_AFTER_PRODUCTS.map((item) => (
                    <SheetClose asChild key={item.href}>
                      <NavLink
                        className={({ isActive }) =>
                          cn(
                            "rounded-md px-3 py-2 text-base font-medium",
                            isActive
                              ? "bg-accent text-accent-foreground"
                              : "text-blueprint-navy hover:bg-accent/70",
                          )
                        }
                        to={item.href}
                      >
                        {item.label}
                      </NavLink>
                    </SheetClose>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}

Navbar.propTypes = {};
