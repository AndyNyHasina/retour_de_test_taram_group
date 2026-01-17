export default function SectionText() {
  return (
    <section className="flex flex-col items-center justify-center flex-1 dark:bg-[#1C1C1C] px-6 py-12 bg-background text-foreground  w-full">
      <h2 className="mb-10 text-4xl font-semibold text-center max-w-3xl tracking-tight  text-white sm:text-4xl md:text-5xl lg:text-6xl">Votre <span className="text-[#71ddae]">site</span> doit <span className="text-[#71ddae]">donner envie</span>  de <span className="text-[#71ddae]">rester</span>, pas de <p className="inline line-through decoration-4 decoration-[#1C1C1C]"> <span className="text-[#71ddae]">revenir</span>  en <span className="text-[#71ddae]">arrière</span>  </p> .</h2>
      <div className="flex flex-col gap-2 item-center text-center max-w-lg text-base  font-medium text-white/80 sm:max-w-2xl sm:text-lg md:text-xl ">
        <p >
          Design moderne, SEO solide, Suivi complet :
        </p>
        <p className="inline">
          on construit un site qui retient vos visiteurs et vous apporte des résultats.
        </p>

      </div>
    </section>
  );
}
