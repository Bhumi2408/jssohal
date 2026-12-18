import { Cog } from "lucide-react";
import Reveal from "./Reveal";

export default function WhatIsBakeryMachine() {
  return (
    <section id="what-is-a-bakery-machine" className="py-24">
      <div className="max-w-content mx-auto px-6">
        <Reveal className="relative max-w-[960px] mx-auto bg-white border border-black/10 rounded-2xl p-8 sm:p-10 overflow-hidden">
          <span className="absolute top-0 left-0 h-[3px] w-full bg-ember" />
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
            <div className="w-[52px] h-[52px] rounded-xl bg-ember/10 flex items-center justify-center flex-none">
              <Cog size={24} className="text-ember" />
            </div>
            <div>
              <span className="eyebrow inline-flex items-center gap-2.5 text-[12.5px] tracking-[0.14em] font-semibold text-ember">
                THE BASICS
              </span>
              <h2 className="font-display font-extrabold leading-[1.15] tracking-tight text-[24px] sm:text-[28px] lg:text-[32px] my-3">
                What Is a Bakery Machine?
              </h2>
              <div className="space-y-4 text-[15.5px] text-[#4a453e] leading-relaxed">
                <p>
                  A bakery machine is any piece of equipment used to prepare, process, cut or handle
                  bakery products in a commercial setting. These machines replace slow manual work
                  with consistent, repeatable operations, which helps bakeries keep product quality
                  uniform and manage daily production smoothly. Depending on the product, bakery
                  machines can be used for slicing bread and toast, portioning cakes, cutting rolls
                  and other tasks that come after baking.
                </p>
                <p>
                  A <strong className="text-ink">bakery machine manufacturer</strong> designs and
                  builds this equipment according to the needs of bakeries, bread plants and
                  food-processing units. At J. S. Engineering, we focus on slicing machinery for
                  bread, toast, cakes and round rolls, so that each product is handled by a machine
                  made for its size and texture.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
