"use client";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import Link from "next/link";
import { Skeleton } from "../ui/skeleton";
import { UserDropdown } from "../user-dropdown";

export const Navbar = () => {
  const { data, isPending } = authClient.useSession();

  return (
    <header className="w-full border-b bg-background">
      <div className="mx-auto flex h-14 items-center justify-between px-20">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image src={"/logo.svg"} alt="logo" width={30} height={30} />
          <Link href="/" className="text-lg font-semibold tracking-tight">
            URL Extractor
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link
            href="/"
            className="text-muted-foreground hover:text-foreground">
            Home
          </Link>
          <Link
            href="/features"
            className="text-muted-foreground hover:text-foreground">
            Features
          </Link>
          <Link
            href="/pricing"
            className="text-muted-foreground hover:text-foreground">
            Pricing
          </Link>
          <Link
            href="/docs"
            className="text-muted-foreground hover:text-foreground">
            Docs
          </Link>
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-2">
          {!isPending && data?.user ? (
            <UserDropdown user={data.user} />
          ) : isPending ? (
            /* loading skeleton or content */
            <div className="flex items-center gap-4 animate-pulse">
              <Skeleton className="size-10 rounded-full" />
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-30" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>
          ) : (
            /* login / signup buttons */
            <>
              <Button variant="ghost" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/signup">Sign Up</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
