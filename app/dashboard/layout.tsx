import { Sheet,SheetTrigger,SheetContent  } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { DashboardNavigation } from '../components/dashboard/DashboardNavigation';
import React from 'react'
import { CircleUser, MenuIcon } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { DropdownMenuTrigger } from '@radix-ui/react-dropdown-menu';
import { Inter, Roboto } from 'next/font/google';
import { getKindeServerSession} from '@kinde-oss/kinde-auth-nextjs/server';
import { redirect } from 'next/navigation';
import { LoginLink, RegisterLink, LogoutLink } from "@kinde-oss/kinde-auth-nextjs";
import { NextSSRPlugin } from "@uploadthing/react/next-ssr-plugin";
import { extractRouterConfig } from "uploadthing/server";
import { ourFileRouter, OurFileRouter } from '../api/uploadthing/core';

const roboto = Roboto({
  subsets: ['latin'],
  variable: '--font-roboto',
})


const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})


export default async function DashboardLayout({children}
    : Readonly<{
  children: React.ReactNode;
}>
) {
  const {getUser} = getKindeServerSession()
  const user = await getUser()

  if(!user || user.email !== 'acazivkovic012@gmail.com') {
    return redirect("/");
  }

  return (
    <>
    <main className={`${inter.className} antialiased pl-5 pr-5 pt-5 relative`}>
        <header>
          <DashboardNavigation/>
        </header>


        <div>
            {children}
        </div>
    </main>    
    </>


  )
}


