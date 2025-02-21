import React, { ReactNode } from "react";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

import "@/styles/admin.css";
import Sidebar from "@/components/admin/Sidebar";
import Header from "@/components/admin/Header";
import { db } from "@/database/drizzle";
import { users } from "@/database/schema";
import { eq } from "drizzle-orm";


const layout = async ({ children }: { children: ReactNode }) => {
    const session = await auth();

    if (!session?.user?.id) redirect("/sign-in");

  return (
    <main className='flex min-h-screen w-full flex-row'>
      <Sidebar session={session}>Sidebar</Sidebar>

      <div className='admin-container'>
          <Headereader session={session} />
          {children}
      </div>
    </main>
  )
   
}

export default layout