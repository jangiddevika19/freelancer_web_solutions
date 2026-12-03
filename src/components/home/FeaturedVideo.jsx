
import { Sparkles, Play } from "lucide-react";

export default function FeaturedVideo() {
  return (
    <section className="relative bg-white px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl">

        {/* Section Heading */}
        <div className="mb-10 text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50/70 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-sky-700">
            <Sparkles size={14} />
            Platform Introduction
          </div>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px]">
            Discover Devika{" "}
            <span className="bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
              Web Solutions
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Explore our digital services, learning resources and
            interactive coding experiences — everything you need
            to build, learn and grow.
          </p>

          <div className="mx-auto mt-6 h-1 w-12 rounded-full bg-sky-500" />
        </div>

        {/* Video Showcase */}
        <div className="relative mx-auto max-w-4xl">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-[0_15px_45px_rgba(15,23,42,0.12)] transition-shadow duration-300 hover:shadow-[0_20px_55px_rgba(15,23,42,0.16)] sm:rounded-3xl">

            <video
              controls
              playsInline
              preload="metadata"
              className="aspect-video w-full object-contain"
            >
              <source
                src="/videos/devika-intro.mp4"
                type="video/mp4"
              />
              Your browser does not support video playback.
            </video>

            <div className="flex items-center justify-between border-t border-white/10 bg-slate-950 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
                  <Play size={15} fill="currentColor" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white sm:text-sm">
                    Devika Web Solutions
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-400 sm:text-xs">
                    Platform Overview
                  </p>
                </div>
              </div>

              <span className="text-[10px] font-medium tracking-wider text-slate-400 sm:text-xs">
                BUILD. LEARN. GROW.
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-7 text-center text-xs font-medium tracking-wide text-slate-400">
          Discover what you can create with Devika Web Solutions.
        </p>

      </div>
    </section>
  );
}
