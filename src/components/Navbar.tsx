import Link from "next/link";
import LogoutButton from "./LogoutButton";

interface NavbarProps {
  userName?: string;
}

export default function Navbar({ userName }: NavbarProps) {
  return (
    <nav className="border-b border-surface-border bg-surface/50 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold text-accent">
          MyLearnCorner
        </Link>

        <div className="flex items-center gap-4">
          {userName ? (
            <>
              <span className="text-sm text-muted">Hi, {userName}</span>
              <LogoutButton />
            </>
          ) : (
            <>
              <Link href="/signin" className="btn-secondary text-sm py-2 px-4">
                Sign in
              </Link>
              <Link href="/signup" className="btn-primary text-sm py-2 px-4">
                Create account
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
