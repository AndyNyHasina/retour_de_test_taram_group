import Image from "next/image";

export default function SectionHeader() {
  return (
    <section className="flex  flex-1   w-full items-center justify-center dark:bg-[#1C1C1C]  ">
      <div className="flex  items-center justify-center gap-4 bg-white px-10 rounded-full shadow-md py-4 shadow-[0_0_30px_0_rgba(113,221,174,0.6)] border border-[#71ddae]/20">
        <Image src="/images/logo1.png" alt="logo" width={56} height={56} />
        <p className="text-sm font-extrabold text-[#1C1C1C] overflow-hidden text-ellipsis uppercase whitespace-nowrap sm:text-lg sm:overflow-visible sm:whitespace-nowrap md:text-xl lg:text-2xl  xl:text-3xl ">Créer un site web <span className="underline decoration-2 decoration-[#1C1C1C] underline-offset-4">vraiment </span>unique</p>
      </div>
    </section>
  );
}
