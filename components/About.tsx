import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="intro" className="pt-24 pb-24">
      <div className="max-w-content mx-auto px-6 grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-16 items-center">
        <Reveal className="relative hidden md:block">
          <Image
            src="/aboutimage.webp"
            alt="J. S. Engineering Company"
            width={520}
            height={480}
            className="w-full h-auto rounded-2xl border border-black/10 object-cover"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <span className="eyebrow inline-flex items-center gap-2.5 text-[12.5px] tracking-[0.14em] font-semibold text-ember">
            SINCE 1948 · DELHI NCR
          </span>
          <h1 className="font-display font-extrabold leading-[1.15] tracking-tight text-[28px] sm:text-[34px] lg:text-[40px] my-4">
            Bakery Machine Manufacturer in Delhi NCR – J. S. Engineering
          </h1>
          <Image
            src="/aboutimage.webp"
            alt="J. S. Engineering Company"
            width={520}
            height={480}
            className="md:hidden w-full h-auto rounded-2xl border border-black/10 object-cover mb-6"
          />
          <div className="space-y-4 text-[15.5px] text-[#4a453e] leading-relaxed">
            <p>
              Looking for a dependable{" "}
              <a href="/#contact" className="font-semibold text-ember hover:underline">
                bakery machine manufacturer
              </a>{" "}
              for your commercial bakery or food production unit? J. S. Engineering is a Delhi-based
              manufacturer of bakery slicing machinery, established in 1948 and now run by its third
              generation.
            </p>
            <p>
              With 75+ years of experience, 5000+ machines delivered and 95% customer satisfaction, we
              supply bakeries and food-processing businesses across India and abroad. Our range
              includes High Speed Bread Slicers, High Speed Toast Slicers, Gravity Bread Slicers, Cake
              Slicing Machines and Round Roll Slicing Machines.
            </p>
            <p>
              Whether you are starting a new bakery, expanding your facility or upgrading existing
              equipment, we help you choose machinery that fits your production needs.
            </p>
          </div>
          <div className="border-l-[3px] border-ember bg-paper-2 rounded-r-lg px-5 py-4 my-6 text-[15px] font-medium text-ink-3">
            &ldquo;From traditional bakery equipment to high-speed automated slicing solutions, we
            engineer machines around real production needs.&rdquo;
          </div>
          <a
            href="#about"
            className="inline-flex items-center gap-2.5 border border-black/10 hover:border-ink text-ink font-semibold px-6 py-3.5 rounded-md transition-colors group"
          >
            Discover Our Story <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
