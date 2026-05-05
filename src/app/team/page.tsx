import Link from "next/link";

export default function Team() {
  const team = [
    { name: "Jacob Wilson", role: "Full-Stack Developer", img: "/img/Jacob.jpg" },
    { name: "Komivi AGBEVIADE", role: "Full-Stack Developer", img: "/img/Jo.jpg" },
    { name: "Mathieu AKAKPO-DJAKPATA", role: "Full-Stack Developer", img: "/img/Mathieu.jpg" }
  ];

  return (
    <div className="pt-32 pb-20">
      <section className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">L&apos;équipe <span className="gradient-text">Webworks</span></h1>
          <p className="text-xl text-foreground/60 leading-relaxed">
            Des experts passionnés par le code et l&apos;innovation, unis pour la réussite de vos projets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {team.map((member, idx) => (
            <div key={idx} className="group text-center">
              <div className="relative mb-8 inline-block">
                <div className="w-64 h-64 rounded-[3rem] overflow-hidden shadow-2xl transition-transform group-hover:scale-105 duration-500">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-primary text-white p-4 rounded-2xl shadow-xl">
                  <i className="fa fa-code"></i>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
              <p className="text-primary font-medium mb-6 uppercase tracking-wider text-sm">{member.role}</p>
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
