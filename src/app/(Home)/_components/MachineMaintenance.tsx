import React from "react";
import { CheckCircle2 } from "lucide-react";
import Picture from "@src/components/picture/Picture";
import { speaker } from "@public/images";

const MachineMaintenance = () => {
  return (
    <section className="w-full bg-[#554434] py-12 px-6 sm:py-20">
      <div className="max-w-7xl p-8 md:p-12 rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* ── LEFT · Image Section ── */}
        <div className=" flex items-center justify-center">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-2xl">
            <Picture
              src={speaker}
              alt="Quality Keyboard"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* ── RIGHT · Content Section ── */}
        <div className="p-8 md:p-12 lg:p-20 flex flex-col justify-center text-left">
          <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-semibold mb-6">
            Quality Keyboard
          </h2>

          <p className="text-white/70 text-sm md:text-base leading-relaxed mb-10 max-w-md">
            We believe that the tools you use should never compete for your
            attention. By stripping away every non-essential feature, we create
            a sanctuary for deep work.
          </p>

          {/* Status/Trust Badges */}
          <div className="flex flex-wrap items-center gap-6">
            {[
              { label: "Tested" },
              { label: "Trusted" },
              { label: "Verified" },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-green-500/80" />
                <span className="text-white/90 text-sm font-medium tracking-wide">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MachineMaintenance;
