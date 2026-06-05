import Link from "next/link";
import Navbar from "@/components/Navbar";
import { getSession } from "@/lib/auth";

export default async function HomePage() {
  const session = await getSession();

  return (
    <div className="glow-bg min-h-screen">
      <Navbar userName={session?.name} />

      <main className="mx-auto max-w-6xl px-6 py-20">
        <section className="text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
            Your personal developer hub
          </p>
          <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
            Build. Ship. Showcase.
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted">
            MyLearnCorner is your own version of GitHub — a place to add projects,
            track how they work, and show off what you&apos;ve built as you learn
            and grow.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {session ? (
              <Link href="/dashboard" className="btn-primary">
                Go to your dashboard
              </Link>
            ) : (
              <>
                <Link href="/signup" className="btn-primary">
                  Create account
                </Link>
                <Link href="/signin" className="btn-secondary">
                  Sign in
                </Link>
              </>
            )}
          </div>
        </section>

        <section className="mt-24 grid gap-6 md:grid-cols-3">
          <div className="card p-6">
            <div className="mb-3 text-2xl">📁</div>
            <h3 className="mb-2 text-lg font-semibold">Add Projects</h3>
            <p className="text-sm text-muted">
              Upload and organize your learning projects in one central place.
            </p>
          </div>
          <div className="card p-6">
            <div className="mb-3 text-2xl">📊</div>
            <h3 className="mb-2 text-lg font-semibold">Track Progress</h3>
            <p className="text-sm text-muted">
              See how your projects are working and monitor your growth over time.
            </p>
          </div>
          <div className="card p-6">
            <div className="mb-3 text-2xl">🚀</div>
            <h3 className="mb-2 text-lg font-semibold">Launch & Share</h3>
            <p className="text-sm text-muted">
              Launch your work and build a portfolio that&apos;s uniquely yours.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
