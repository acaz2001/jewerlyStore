"use client";

{/*import { cn } from "@/lib/utils";*/}
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LoginLink, RegisterLink, LogoutLink } from "@kinde-oss/kinde-auth-nextjs";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { CircleUser } from "lucide-react";
import { cn } from "@/lib/utils";


const links = [
  {
    name: "Dashboard",
    href: "/dashboard",
  },
  {
    name: "Orders",
    href: "/dashboard/orders",
  },
  {
    name: "Products",
    href: "/dashboard/products",
  },
  {
    name: "Banner Picture",
    href: "/dashboard/banner",
  },
];

export function DashboardNavigation() {
  const pathname = usePathname();
  return (
    <>
    <main className={`antialiased sticky top-0 w-full`}>
      <header className='w-full  flex h-16 items-center justify-between border-b bg-white'>  
        <div className="flex flex-row gap-5">
          {links.map((link) => (
          <div key={link.href} className="flex">
            <Link
              key={link.href}
              href={link.href}
              className={cn(link.href === pathname ? 'text-black' : 'text-muted-foreground hover:text-foreground')}
            >
              {link.name}
            </Link>
           </div>
          ))}
       </div>

        <div>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon" className="rounded-full">
                <CircleUser className="w-5 h-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                  <Button asChild>
                    <LogoutLink>Logout</LogoutLink>
                  </Button>
                {/*<LogoutLink>Logout</LogoutLink>*/}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header> 
    </main>
    </>
  );
}