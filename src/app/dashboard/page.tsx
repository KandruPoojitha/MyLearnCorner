import Link from "next/link";
import Navbar from "@/components/Navbar";
import { getSession } from "@/lib/auth";
import { findUserById } from "@/lib/users";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) redirect("/signin");

  const user = await findUserById(session.userId);
  if (!user) redirect("/signin");

  const memberSince = user.createdAt.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="glow-bg min-h-screen">
      <Navbar userName={user.name} />

      <main className="mx-auto max-w-6xl px-6 py-12">
        <section className="mb-10">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent">
            Launch pad
          </p>
          <h1 className="mb-2 text-3xl font-bold">
            Welcome, {user.name}!
          </h1>
          <p className="text-muted">
            This is your personal hub. Add projects here as you build them.
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="card p-6">
            <h2 className="mb-4 text-lg font-semibold">Your profile</h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-surface-border pb-2">
                <dt className="text-muted">Name</dt>
                <dd className="font-medium">{user.name}</dd>
              </div>
              <div className="flex justify-between border-b border-surface-border pb-2">
                <dt className="text-muted">Email</dt>
                <dd className="font-medium">{user.email}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Member since</dt>
                <dd className="font-medium">{memberSince}</dd>
              </div>
            </dl>
          </div>

          <div className="card p-6">
            <h2 className="mb-4 text-lg font-semibold">Your projects</h2>
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-surface-border py-12 text-center">
              <p className="mb-2 text-4xl">🛠️</p>
              <p className="mb-1 font-medium">No projects yet</p>
              <p className="mb-4 text-sm text-muted">
                This is where your projects will live — like your own GitHub repos.
              </p>
              <button
                type="button"
                disabled
                className="btn-primary cursor-not-allowed opacity-50"
                title="Coming soon"
              >
                Add project (coming soon)
              </button>
            </div>
          </div>
        </div>

        <section className="mt-10 card p-6">
          <h2 className="mb-3 text-lg font-semibold">What&apos;s next?</h2>
          <ul className="space-y-2 text-sm text-muted">
            <li className="flex items-start gap-2">
              <span className="text-accent">→</span>
              Add your first project with a name, description, and live demo link
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent">→</span>
              Track status: in progress, deployed, or archived
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent">→</span>
              Share your launch page with others
            </li>
          </ul>
          <Link
            href="/"
            className="mt-4 inline-block text-sm text-accent hover:underline"
          >
            ← Back to home
          </Link>
        </section>
      </main>
    </div>
  );
}
