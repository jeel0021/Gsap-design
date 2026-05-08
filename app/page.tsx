import { LenisProvider } from "@/app/elements/LenisProvider";
import { NavBar } from "@/app/elements/navbar/NavBar";
import Homepage from "@/imports/home/homepage";

export default function Home() {
  return (
    <LenisProvider>
       <NavBar />
      <main className="relative">
        <Homepage />
      </main>
    </LenisProvider>
  );
}
