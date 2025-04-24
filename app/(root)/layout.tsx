import { ReactNode } from "react";
import Header from "@/components/Header";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { db } from "@/database/drizzle";
import { users } from "@/database/schema";
import { eq } from "drizzle-orm";

const Layout = async ({ children }: { children: ReactNode }) => {
  const session = await auth();

  // Redirect to sign-in if no session exists
  if (!session) {
    redirect("/sign-in");
    return null; // Prevent rendering layout if no session
  }

  // Handle the session activity update
  if (session?.user?.id) {
    const user = await db
      .select()
      .from(users)
      .where(eq(users.id, session.user.id))
      .limit(1);

    if (user.length > 0) {
      const currentDate = new Date().toISOString().slice(0, 10); // Get current date in YYYY-MM-DD format

      // Check if the user's last activity is different from today's date
      if (user[0].lastActivityDate !== currentDate) {
        await db
          .update(users)
          .set({ lastActivityDate: currentDate })
          .where(eq(users.id, session.user.id));
      }
    }
  }

  return (
    <main className="root-container">
      <div className="mx-auto max-w-7xl">
        <Header session={session} />

        <div className="mt-20 pb-20">{children}</div>
      </div>
    </main>
  );
};

export default Layout;
