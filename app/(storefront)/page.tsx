
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { LoginLink, RegisterLink } from "@kinde-oss/kinde-auth-nextjs";
import { UploadDropzone } from "../lib/uploadthing";
import AuthButtons from "../components/client/AuthButtons";
import { Hero } from "../components/storefront/Hero";
import { CategoriesSelection } from "../components/storefront/CategorySelection";
import { FeaturedProducts } from "../components/storefront/FeaturedProducts";

export default function Home() {
  return (
    <div className="font-sans min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1>Home Page</h1>
      <Hero></Hero>
      <CategoriesSelection/>
      <FeaturedProducts/>
    </div>
  );
}
