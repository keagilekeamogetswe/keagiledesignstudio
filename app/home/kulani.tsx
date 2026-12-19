import React from "react";

export function MinfulToDetail({
  // Top minimalist quote (.quote-1)
  topQuote = "It's all too easy to dismiss the future. People confuse what's impossible today with what's impossible tomorrow.",
  topAuthor = "George Church",

  // Bottom editorial quote card
  leadText = "Working toward a Colossal achievement like bringing back an extinct species is the kind of thing that our brightest minds want to do.",
  bodyText = "Colossal's ambition is an inspiring example of what can be done, and the technological by-products of doing it will invigorate the industry of genetic engineering. I am excited to see this happen as fast as possible, because a new generation of bright minds, using this new technology, can do something about the ecological crisis they are inheriting. Our unbridled exploitation of nature has fought a war with evolution, and the natural world doesn't have a chance without us. Precision genetic engineering can begin to reverse this damage, by creating bacteria that eat plastic, corals that are resilient to heat, and restoring ecological balance in threatened habitats.",
  authorName = "TOM GRUBER",
  authorBio = "Founder and creator of Siri, product designer and Stanford AI researcher",
  authorRole = "[ COLOSSAL EXECUTIVE ADVISORY BOARD MEMBER ]",
  categoryTag = "SCIENCE & TECHNOLOGY",
  refCode = "REF 0003",
  imageSrc = "https://via.placeholder.com/600x600?text=Tom+Gruber",
  imageAlt = "Portrait of Tom Gruber",
}) {
  return (
    <div className="w-full bg-white text-neutral-900">
      {/* 1. Minimalist Centered Quote (.quote-1) */}
      <section className="quote-1 w-full bg-white px-6 py-20 md:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <blockquote className="text-2xl font-normal leading-snug tracking-tight text-neutral-900 sm:text-4xl md:text-5xl">
            “{topQuote}”
          </blockquote>
          <figcaption className="mt-8 text-sm font-medium text-neutral-600 md:mt-10 md:text-base">
            • {topAuthor}
          </figcaption>
        </div>
      </section>

      {/* 2. Editorial Quote Card (Tom Gruber) */}
      <section className="w-full overflow-hidden border-t border-neutral-200 bg-white">
        {/* Top Metadata Bar */}
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 text-[10px] font-mono uppercase tracking-widest text-neutral-500">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-neutral-900" />
            <span>[ QUOTE ]</span>
          </div>
          <div className="hidden flex-1 border-b border-neutral-900 mx-6 sm:block" />
          <span className="sm:hidden">{refCode}</span>
        </div>

        {/* Main Content Grid */}
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 pb-16 pt-8 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Left Column: Quote Copy */}
          <div className="lg:col-span-6">
            {/* Decorative diagonal hatch bar */}
            <div
              className="mb-6 h-2 w-24 opacity-40"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(-45deg, #171717, #171717 1px, transparent 1px, transparent 4px)",
              }}
            />

            <p className="text-xl font-normal leading-relaxed text-neutral-900 sm:text-2xl">
              “{leadText}
            </p>
            <p className="mt-6 text-sm leading-relaxed text-neutral-600 sm:text-base">
              {bodyText}”
            </p>
          </div>

          {/* Right Column: Framed Portrait */}
          <div className="relative lg:col-span-6">
            <div className="mb-2 hidden font-mono text-[10px] uppercase tracking-widest text-neutral-500 sm:block">
              {refCode}
            </div>
            <div className="relative border border-lime-400 bg-white p-2 sm:p-3">
              <img
                src={imageSrc}
                alt={imageAlt}
                className="aspect-square w-full object-cover grayscale-[15%] contrast-105"
              />
            </div>
          </div>
        </div>

        {/* Bottom Gradient / Editorial Footer Band */}
        <div className="relative bg-gradient-to-r from-fuchsia-600 via-purple-700 to-amber-700 text-white">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-10 lg:grid-cols-12 lg:items-end">
            {/* Left Side: Orange dot + Category Tag */}
            <div className="relative flex flex-col justify-between lg:col-span-6">
              <div className="mb-4 flex items-center justify-between lg:justify-end">
                <span className="border border-white/50 bg-black/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider backdrop-blur-sm">
                  {categoryTag}
                </span>
              </div>
              <div className="h-1.5 w-1.5 bg-white/80" />
            </div>

            {/* Right Side: Author Info */}
            <div className="flex flex-col justify-between lg:col-span-6 lg:pl-4">
              <div className="flex items-start justify-between">
                <h3 className="font-mono text-2xl font-medium tracking-wide sm:text-3xl">
                  {authorName}
                </h3>
                <span className="text-lg font-light text-white/80">+</span>
              </div>
              <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/90 sm:text-sm">
                {authorBio}
              </p>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-white/75">
                {authorRole}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MinfulToDetail;
