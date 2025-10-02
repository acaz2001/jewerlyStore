// app/components/AuthButtons.tsx
"use client";
import { Button } from "@/components/ui/button";
import { LoginLink, RegisterLink, LogoutLink } 
  from "@kinde-oss/kinde-auth-nextjs/components";

export default function AuthButtons() {
  return (
    <div className="flex gap-3">
    <Button asChild><LoginLink>Login</LoginLink></Button>
    <Button asChild><RegisterLink>Sign Up</RegisterLink></Button>
    {/*<Button asChild><LogoutLink>Odjava</LogoutLink></Button>*/}
      
      
      
    </div>
  );
}
