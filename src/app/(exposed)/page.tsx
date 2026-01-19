'use client';

import { ArrowRight } from '@untitledui/icons';
import Link from 'next/link';

import { Button } from '@/components/base/buttons/button';
import { ThemeToggler } from '@/components/base/theme-toggler';
import { useAuth } from '@/contexts/auth-context';

export default function HomePage() {
  const { isAuthenticated, isLoading, user } = useAuth();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-primary px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="text-xl font-semibold text-primary">
            Template
          </Link>

          <nav className="flex items-center gap-3">
            <ThemeToggler />
            {isLoading ? (
              <div className="h-10 w-24 animate-pulse rounded-lg bg-secondary" />
            ) : isAuthenticated ? (
              <Button color="primary" size="sm" href="/dashboard">
                Go to Dashboard
              </Button>
            ) : (
              <>
                <Button color="tertiary" size="sm">
                  <Link href="/auth/login">Sign in</Link>
                </Button>
                <Button color="primary" size="sm">
                  <Link href="/auth/register">Get started</Link>
                </Button>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-display-lg font-semibold text-primary">Next.js Frontend Template</h1>

          <p className="mt-6 text-xl text-tertiary">
            A production-ready template with authentication, protected routes, and a modular
            architecture built with Next.js, TanStack Query, and Zod.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            {isLoading ? (
              <div className="h-12 w-48 animate-pulse rounded-lg bg-secondary" />
            ) : isAuthenticated ? (
              <Link href="/dashboard">
                <Button color="primary" size="lg" iconTrailing={ArrowRight}>
                  Continue to Dashboard
                </Button>
              </Link>
            ) : (
              <>
                <Link href="/auth/register">
                  <Button color="primary" size="lg" iconTrailing={ArrowRight}>
                    Get started
                  </Button>
                </Link>
                <Link href="/auth/login">
                  <Button color="secondary" size="lg">
                    Sign in
                  </Button>
                </Link>
              </>
            )}
          </div>

          {isAuthenticated && user && (
            <p className="mt-6 text-md text-tertiary">Welcome back, {user.fullName}!</p>
          )}
        </div>

        <div className="mx-auto mt-24 grid max-w-5xl gap-8 sm:grid-cols-3">
          <div className="rounded-xl border border-primary p-6">
            <h3 className="text-lg font-semibold text-primary">Authentication</h3>
            <p className="mt-2 text-sm text-tertiary">
              JWT-based auth with httpOnly cookies, token refresh, and middleware protection.
            </p>
          </div>

          <div className="rounded-xl border border-primary p-6">
            <h3 className="text-lg font-semibold text-primary">Modular Architecture</h3>
            <p className="mt-2 text-sm text-tertiary">
              Layered module structure with API, services, UI, and validators.
            </p>
          </div>

          <div className="rounded-xl border border-primary p-6">
            <h3 className="text-lg font-semibold text-primary">Form Components</h3>
            <p className="mt-2 text-sm text-tertiary">
              React Hook Form integrated components with Zod validation.
            </p>
          </div>
        </div>
      </main>

      <footer className="border-t border-primary px-6 py-6">
        <div className="mx-auto max-w-7xl text-center text-sm text-tertiary">
          Built with Next.js, TanStack Query, React Hook Form, and Zod
        </div>
      </footer>
    </div>
  );
}
