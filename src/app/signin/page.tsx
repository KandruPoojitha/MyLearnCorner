import { redirect } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import Navbar from "@/components/Navbar";
import { getSession } from "@/lib/auth";

export default async function SignInPage() {
  const session = await getSession();
  if (session) redirect("/dashboard");

  return (
    <div className="glow-bg min-h-screen">
      <Navbar />
      <main className="flex items-center justify-center px-6 py-16">
        <AuthForm mode="signin" />
      </main>
    </div>
  );
}
