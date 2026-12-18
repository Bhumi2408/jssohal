import Reveal from "./Reveal";

const steps = [
  {
    title: "Product type",
    desc: "Start by deciding which product you will be slicing or handling, whether it is bread, toast, cakes or round rolls, because each product has a different size, softness and texture and needs a machine designed for it.",
  },
  {
    title: "Production capacity",
    desc: "Work out how much you need to produce every day or every hour, and choose a machine that can comfortably meet that output without being pushed to its limit all the time.",
  },
  {
    title: "Specifications",
    desc: "Check the machine dimensions, power requirement and operating conditions in advance, so you know it will work with your electrical supply and fit smoothly into your existing production line.",
  },
  {
    title: "Available space",
    desc: "Measure the area where the machine will be installed, and leave enough room around it for operators to work safely and for regular cleaning and maintenance.",
  },
  {
    title: "Future expansion",
    desc: "Think about how your bakery may grow in the next few years, and choose equipment that can support higher volumes or new products instead of replacing it too soon.",
  },
  {
    title: "Manufacturer experience",
    desc: "Choose a supplier with proven industry knowledge, a track record with similar bakeries and reliable support, since this directly affects how well the machine performs over time.",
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
          <p className="max-w-[820px] mx-auto text-center mt-10 text-[15.5px] text-[#5b564d] leading-relaxed">
            Choosing the right machine becomes much easier when you speak to an experienced{" "}
            <strong className="text-ink">bakery machine manufacturer in Delhi NCR</strong> who
            understands real production conditions. A good manufacturer will look at your product,
            capacity and space together, and suggest equipment that matches your needs instead of
            selling you something that is too small or unnecessarily complex.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
