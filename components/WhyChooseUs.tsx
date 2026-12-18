import { History, PackageCheck, Smile, Layers, MapPin, Globe, ClipboardList } from "lucide-react";
import Reveal from "./Reveal";

const items = [
  { icon: History, title: "Legacy since 1948", desc: "Three generations of manufacturing experience." },
  { icon: PackageCheck, title: "5000+ machines delivered", desc: "Proven across many kinds of bakery production." },
  { icon: Smile, title: "95% customer satisfaction", desc: "A reflection of our focus on customer requirements." },
  { icon: Layers, title: "Specialized range", desc: "Dedicated machines for bread, toast, cakes and round rolls." },
  { icon: MapPin, title: "Easy to reach", desc: "Our Wazirpur facility is convenient for Delhi NCR businesses." },
  { icon: Globe, title: "International reach", desc: "We serve customers in several countries." },
  { icon: ClipboardList, title: "Project consultancy", desc: "Guidance on machinery selection and bakery setup." },
];

export default function WhyChooseUs() {
  return (
    <section id="why" className="py-24">
      <div className="max-w-content mx-auto px-6">
        <Reveal className="max-w-[760px] mx-auto text-center mb-12">
          <span className="eyebrow inline-flex items-center gap-2.5 text-[12.5px] tracking-[0.14em] font-semibold text-ember">
            WHY CHOOSE US
          </span>
          <h2 className="font-display font-extrabold leading-[1.14] tracking-tight text-[28px] sm:text-[34px] lg:text-[40px] my-4">
            Why Choose J. S. Engineering?
          </h2>
          <p className="text-[15.5px] text-[#5b564d] leading-relaxed">
            When you invest in production equipment, the experience and reliability of your bakery
            machine manufacturer matter as much as the machine itself, and here is what you can expect
            from us:
          </p>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-black/10 border border-black/10 rounded-2xl overflow-hidden">
            {items.map((item, i) => (
              <div
                key={item.title}
                className={`bg-white p-7 ${i === items.length - 1 ? "sm:col-span-2 lg:col-span-2" : ""}`}
              >
                <div className="w-[46px] h-[46px] rounded-lg bg-paper-2 flex items-center justify-center mb-4.5">
                  <item.icon size={22} className="text-ember" />
                </div>
                <h3 className="text-base font-extrabold mb-2">{item.title}</h3>
                <p className="text-[13.5px] text-[#5b564d] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
