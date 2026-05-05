import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Notre Équipe | Webworks & Consulting",
  description: "Rencontrez nos experts passionnés : développeurs full-stack dédiés à la réussite de vos projets numériques.",
  openGraph: {
    title: "Notre Équipe | Webworks & Consulting",
    description: "Des talents au service de votre innovation.",
  },
};

export default function Team() {
  const team = [
    { name: "Jacob Wilson", role: "Full-Stack Developer", img: "/img/Jacob.jpg" },
    { name: "Komivi AGBEVIADE", role: "Full-Stack Developer", img: "/img/Jo.jpg" },
    { name: "Mathieu AKAKPO-DJAKPATA", role: "Full-Stack Developer", img: "/img/Mathieu.jpg" }
  ];

  return (
    <div className="pt-32 md:pt-40 pb-16 md:pb-32">
      <section className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <h1 className="text-4xl md:text-6xl font-black mb-4 md:mb-6 uppercase tracking-tighter">L&apos;équipe <br className="md:hidden" /> <span className="gradient-text">Webworks.</span></h1>
          <p className="text-base md:text-xl text-foreground/60 leading-relaxed font-bold">
            Des experts passionnés par le code et l&apos;innovation, unis pour la réussite de vos projets.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16">
          {team.map((member, idx) => (
            <div key={idx} className="group text-center">
              <div className="relative mb-6 md:mb-8 inline-block">
                <div className="w-48 h-48 md:w-64 md:h-64 rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl transition-transform group-hover:scale-105 duration-500">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-3 -right-3 md:-bottom-4 md:-right-4 bg-primary text-white p-3 md:p-4 rounded-xl md:rounded-2xl shadow-xl">
                  <i className="fa fa-code text-sm md:text-base"></i>
                </div>
              </div>
              <h3 className="text-xl md:text-2xl font-black mb-1 md:mb-2 uppercase tracking-tighter">{member.name}</h3>
              <p className="text-primary font-black mb-4 md:mb-6 uppercase tracking-widest text-[10px] md:text-xs">{member.role}</p>
              <div className="flex justify-center space-x-4">
                {["facebook-f", "linkedin-in", "instagram"].map((s) => (
                  <a key={s} href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                    <i className={`fab fa-${s}`}></i>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
