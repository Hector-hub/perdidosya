"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Menu,
  X,
  Sun,
  Moon,
  LogOut,
  LogIn,
  Home,
  GraduationCap,
  Wrench,
  Megaphone,
  Heart,
  User,
  ChevronDown,
  LayoutDashboard,
  Bell,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { AuthService } from "@/services/shared";
import { useUnibeAuth } from "@/hooks/useUnibeAuth";
import Swal from "sweetalert2";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

export function UnibeNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { user, profile, isAuthenticated } = useUnibeAuth();
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node)
      ) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleUserMenu = () => setIsUserMenuOpen(!isUserMenuOpen);
  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  const handleSignOut = async () => {
    try {
      const result = await Swal.fire({
        title: "¿Cerrar sesión?",
        text: "¿Estás seguro de que deseas cerrar sesión?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Sí, cerrar sesión",
        cancelButtonText: "Cancelar",
      });

      if (!result.isConfirmed) {
        return;
      }

      await AuthService.signOut();
      Swal.fire({
        title: "Sesión cerrada",
        text: "Has cerrado sesión correctamente",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
      Swal.fire({
        title: "Error",
        text: "Error al cerrar sesión",
        icon: "error",
        confirmButtonColor: "#3085d6",
      });
    }
  };

  const isActive = (path: string) => {
    return pathname.startsWith(path);
  };

  // Navigation items based on authentication
  const publicNavItems = [
    { href: "/landing", label: "Inicio", icon: Home },
    { href: "/about", label: "Acerca de", icon: Home },
  ];

  const authenticatedNavItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    {
      href: "/modules/academics",
      label: "Académico",
      icon: GraduationCap,
      roles: ["student", "teacher", "admin"],
    },
    {
      href: "/modules/administration",
      label: "Administrativo",
      icon: Wrench,
      roles: ["admin", "staff"],
    },
    {
      href: "/modules/communication",
      label: "Comunicación",
      icon: Megaphone,
      roles: ["student", "teacher", "admin", "staff"],
    },
    {
      href: "/modules/life/perdidosya",
      label: "PerdidosYa!",
      icon: Heart,
      roles: ["student", "teacher", "admin", "staff"],
    },
  ];

  const filteredAuthNavItems = authenticatedNavItems.filter(
    (item) => !item.roles || (profile && item.roles.includes(profile.role))
  );

  const navItems = isAuthenticated ? filteredAuthNavItems : publicNavItems;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={toggleMenu}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
            <span className="sr-only">Alternar menú</span>
          </Button>
          <Link
            href={isAuthenticated ? "/dashboard" : "/landing"}
            className="flex items-center gap-2"
          >
            <Image
              src="/images/logo-no-bg.png"
              alt="Unibe noPay Logo"
              width={40}
              height={40}
            />
            <span className="text-xl hidden sm:block font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Unibe noPay
            </span>
          </Link>
        </div>

        <div className="flex items-center">
          {/* Mobile Navigation */}
          <nav
            className={`${
              isMenuOpen ? "flex" : "hidden"
            } md:hidden absolute top-16 left-0 right-0 z-50 flex-col gap-2 p-4 bg-background border-b`}
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium flex items-center gap-2 px-3 py-2 rounded-md ${
                    isActive(item.href)
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium flex items-center gap-1 px-3 py-2 rounded-md transition-colors ${
                    isActive(item.href)
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2 ml-4">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              suppressHydrationWarning
            >
              {mounted &&
                (theme === "dark" ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                ))}
              <span className="sr-only">Cambiar tema</span>
            </Button>

            {/* Notifications (authenticated only) */}
            {isAuthenticated && (
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
                <span className="sr-only">Notificaciones</span>
              </Button>
            )}

            {/* User Menu or Login Button */}
            {isAuthenticated && user && profile ? (
              <div className="relative" ref={userMenuRef}>
                <Button
                  variant="ghost"
                  className="flex items-center gap-2 p-1 h-auto"
                  onClick={toggleUserMenu}
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={profile.photoURL || "/placeholder-user.jpg"}
                      alt={profile.displayName || "Usuario"}
                    />
                    <AvatarFallback>
                      {profile.displayName?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden sm:inline-block max-w-24 truncate text-sm">
                    {profile.displayName}
                  </span>
                  <ChevronDown className="h-4 w-4" />
                </Button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 py-1 bg-background border rounded-md shadow-lg z-50">
                    <div className="px-3 py-2 border-b">
                      <p className="text-sm font-medium">
                        {profile.displayName}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {user.email}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge
                          variant="secondary"
                          className="text-xs capitalize"
                        >
                          {profile.role === "student"
                            ? "Estudiante"
                            : profile.role === "teacher"
                            ? "Docente"
                            : profile.role === "admin"
                            ? "Admin"
                            : "Personal"}
                        </Badge>
                      </div>
                    </div>
                    <Link
                      href="/profile"
                      className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-accent"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <User className="h-4 w-4" />
                      Mi perfil
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-accent text-left"
                    >
                      <LogOut className="h-4 w-4" />
                      Cerrar sesión
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/auth/login">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-1"
                >
                  <LogIn className="h-4 w-4" />
                  <span className="hidden sm:inline">Iniciar sesión</span>
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
