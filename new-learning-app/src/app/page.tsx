import Features from "@/ui/components/sections/features";
import Footer from "@/ui/components/sections/footer";
import Hero from "@/ui/components/sections/hero";
import Navbar from "@/ui/components/sections/navbar";
import Pricing from "@/ui/components/sections/pricing";
import { Feather } from "lucide-react";

export default function Home() {
 return(
  <>
 <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
  <Navbar/>
  <Hero/>
  <Features/>
  <Pricing/>
  <Footer/>  
 </div>
  </>
 );
}
