import Image from "next/image";
import Reveal from "./Reveal";

const timeline = [
  {
    year: "1948",
    title: "Foundation",
    text: "S. Jaswant Singh Sohal founded the company and began manufacturing bakery machinery.",
  },
  {
    year: "1970s",
    title: "Bread Slicing Innovation",
    text: "The second generation introduced bread slicing innovations.",
  },
  {
    year: "Today",
    title: "Advanced Machinery",
    text: "The third generation continues the legacy with modern bakery machinery solutions.",
  },
];

export default function Heritage() {
  return (
    <section id="about" className="py-24 bg-paper-2">
      <div className="max-w-content mx-auto px-6">
        <Reveal className="max-w-[820px] mx-auto text-center mb-12">
          <span className="eyebrow inline-flex items-center gap-2.5 text-[12.5px] tracking-[0.14em] font-semibold text-ember">
            ABOUT US
          </span>
          <h2 className="font-display font-extrabold leading-[1.14] tracking-tight text-[28px] sm:text-[34px] lg:text-[40px] my-4">
            About J. S. Engineering – Our Journey Since 1948
          </h2>
          <p className="text-[15.5px] text-[#5b564d] leading-relaxed">
            J. S. Engineering was founded in 1948 by S. Jaswant Singh Sohal. Over three generations, it
            has grown into a trusted name in bakery machinery.
          </p>
        </Reveal>

        <Reveal>
          <Image
            src="/heritage.webp"
            alt="Heritage journey of J. S. Sohal, J. S. Engineering Company"
            width={1536}
            height={1024}
            className="w-full h-auto rounded-2xl border border-black/10"
          />
        </Reveal>

        <Reveal className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          {timeline.map((t) => (
            <div key={t.year} className="bg-white border border-black/10 border-t-[3px] border-t-ember rounded-xl px-6 py-5">
              <h3 className="font-display font-extrabold text-[19px] mb-1">
                {t.year} – {t.title}
              </h3>
              <p className="text-[13.5px] text-steel leading-relaxed">{t.text}</p>
            </div>
          ))}
        </Reveal>

        <Reveal>
          <p className="max-w-[820px] mx-auto text-center mt-8 text-[15.5px] text-[#5b564d] leading-relaxed">
            We operate from our manufacturing facility in Wazirpur Industrial Area, Delhi, a
            well-known hub for industrial and engineering businesses. From here, we supply bakery
            slicing machinery to commercial bakeries, bread plants and food-processing units across
            Delhi NCR and other parts of India, and we also serve customers in international markets.
            Our location makes it easy for local businesses to visit us, see our machines and discuss
            their requirements in person.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
