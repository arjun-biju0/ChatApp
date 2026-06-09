import Navbar from "@/components/base/Navbar";
import HeroSection from "@/components/base/HeroSection";
import FeatureSection from "@/components/base/FeatureSection";
import UserReviews from "@/components/base/UserReviews";
import Footer from "@/components/base/Footer";
import { authOption, CustomSession } from "../api/auth/[...nextauth]/options";
import { getServerSession } from "next-auth";
import DashNav from "@/components/dashboard/DashNav";
export default async function LandingPage() {
  const session: CustomSession|null = await getServerSession(authOption)
  return (
    <div >
      <DashNav name={session?.user?.name!} image={session?.user?.image ?? undefined}/>
    </div>
  );
}