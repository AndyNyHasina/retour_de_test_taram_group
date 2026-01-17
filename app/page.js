import SectionHeader from "@/components/section-header";
import SectionText from "@/components/section-text";
import SectionBouton from "@/components/section-bouton";

export default function Home() {
  return (
    <div className="flex h-screen w-screen flex-col bg-background justify-center items-center dark:bg-[#1C1C1C]">
        <SectionHeader/>
        <SectionText/>
        <SectionBouton/>
    </div>
  );
}