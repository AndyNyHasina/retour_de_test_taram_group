import Bouton from "@/components/ui/bouton";
import { FaCalendarAlt, FaArrowDown } from "react-icons/fa"
import Image from "next/image"
export default function SectionBouton() {
  return (
    <section className="flex  flex-1 flex-wrap gap-6 items-center py-8 dark:bg-[#1c1c1c]  w-full justify-center">
      <div className="relative group">
        <Bouton className=" bg-gradient-to-r from-[#71DDAE] to-[#2A9D7A] px-6 py-3 text-lg font-extrabold tracking-wide text-[#1C1C1C] shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 h-12 whitespace-nowrap sm:w-auto sm:px-8 sm:py-4 sm:text-xl md:px-8 md:py-4 md:text-2xl md:h-[68px]">
          <FaCalendarAlt />
          <span> Prendre RDV</span>
        </Bouton>
        <Image src="/images/logo2.png" alt="click" width={140} height={100} className="absolute  -bottom-16 -left-12 pointer-events-none hidden md:block" />
      </div>
      <Bouton className="bg-transparent border-2 border-[#71DDAE] text-[#71DDAE] px-6 py-3 text-lg font-extrabold hover:bg-[#71DDAE]/10 transition-colors flex items-center gap-3 whitespace-nowrap  sm:w-auto sm:px-8 sm:py-4 sm:text-xl md:px-8 md:py-4 md:text-2xl md:h-[68px]">
        <span>Découvrir nos projets</span>
        <FaArrowDown />
      </Bouton>
    </section>
  );
}
