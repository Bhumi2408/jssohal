import Reveal from "./Reveal";

const steps = [
  { title: "Product type", desc: "Bread, toast, cakes or round rolls." },
  { title: "Production capacity", desc: "Your daily output requirement." },
  { title: "Specifications", desc: "Dimensions, power and operating requirements." },
  { title: "Available space", desc: "Make sure the machine fits your production area." },
  { title: "Future expansion", desc: "Plan for growth in capacity." },
  {
    title: "Manufacturer experience",
    desc: "Choose a supplier with relevant industry knowledge and after-sales support.",
  },
];

export default function SelectionGuide() {
  return (
    <section id="selection-guide" className="py-24 bg-paper-2">
      <div className="max-w-content mx-auto px-6">
        <Reveal className="max-w-[760px] mx-auto text-center mb-12">
          <span className="eyebrow inline-flex items-center gap-2.5 text-[12.5px] tracking-[0.14em] font-semibold text-ember">
            BUYING GUIDE
          </span>
          <h2 className="font-display font-extrabold leading-[1.14] tracking-tight text-[28px] sm:text-[34px] lg:text-[40px] my-4">
            How to Select the Right Bakery Machinery
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <Reveal
              key={step.title}
              delay={(i % 3) * 0.06}
              className="relative bg-white border border-black/10 rounded-2xl p-7 overflow-hidden"
            >
              <span className="absolute top-0 left-0 h-[3px] w-full bg-ember" />
              <span className="font-display font-extrabold text-[32px] leading-none text-ember/25">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display font-extrabold text-[17px] leading-snug mt-3 mb-2">
                {i + 1}. {step.title}
              </h3>
              <p className="text-[14px] text-[#5b564d] leading-relaxed">{step.desc}</p>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="max-w-[760px] mx-auto text-center mt-10 text-[15.5px] font-semibold text-ink leading-relaxed">
            Discussing these points with an experienced manufacturer helps you pick the right equipment.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
