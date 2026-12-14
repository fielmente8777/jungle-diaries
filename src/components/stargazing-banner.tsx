import Image from "next/image";

function MoonIcon() {
  return (
    <svg
      width={32}
      height={32}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M24 6.66675H29.3333"
        stroke="#E8BD3A"
        strokeWidth="2.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26.6667 4V9.33333"
        stroke="#E8BD3A"
        strokeWidth="2.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.98 16.6479C27.855 18.9627 27.0622 21.1919 25.6974 23.0658C24.3326 24.9397 22.4542 26.3781 20.2894 27.2073C18.1245 28.0364 15.7658 28.2207 13.4984 27.7379C11.231 27.2551 9.15193 26.1259 7.51261 24.4868C5.87328 22.8476 4.74384 20.7687 4.26081 18.5014C3.77779 16.234 3.96185 13.8753 4.79076 11.7103C5.61967 9.54533 7.05794 7.6668 8.93169 6.3018C10.8054 4.93679 13.0345 4.14375 15.3493 4.01855C15.8893 3.98921 16.172 4.63188 15.8853 5.08921C14.9265 6.62329 14.516 8.43704 14.7207 10.2345C14.9254 12.0319 15.7332 13.7069 17.0124 14.9861C18.2916 16.2653 19.9666 17.0732 21.7641 17.2779C23.5615 17.4826 25.3753 17.072 26.9093 16.1132C27.368 15.8265 28.0093 16.1079 27.98 16.6479Z"
        stroke="#E8BD3A"
        strokeWidth="2.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StargazingBanner() {
  return (
    <section
      id="stargazing-banner"
      aria-labelledby="signature-exp-title"
      className="tone-paper bg-[#EADCC0]"
    >
      <div className="signature-experience group relative isolate overflow-hidden border-y border-line bg-[#EADCC0]">
        <div className="signature-experience-image absolute inset-0">
          <Image
            src="/destinn/rooftop-stargazing.jpg"
            alt="Stargazing through astronomical equipment on the rooftop at Destinn Dhela Retreat"
            fill
            sizes="100vw"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>

        <div className="signature-experience-fade absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1600px] items-start px-5 sm:px-8 lg:items-center lg:px-12 xl:px-14">
          <div className="signature-experience-copy flex w-full flex-col items-start py-10 lg:max-w-[636px] lg:py-12">
            <span aria-hidden="true" className="mb-5">
              <MoonIcon />
            </span>

            <p className="mb-5 rounded border border-[#8F6226]/35 bg-[#EADCC0]/90 px-4 py-2 text-xs font-medium leading-5 tracking-[1.5px] text-[#8F6226] uppercase sm:text-sm">
              A SIGNATURE DESTINN DHELA EXPERIENCE
            </p>

            <h2 id="signature-exp-title" className="text-h2 text-ink">
              Evenings End Beneath A Sky Full Of Stars.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-[1.65] text-ink-soft sm:text-lg">
              After the forest quiets, the night becomes the destination. Slow down on the rooftop and discover the
              sky through dedicated astronomical equipment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
