import Image from "next/image";
import Link from "next/link";
import { FaEnvelope, FaLocationDot, FaPhone } from "react-icons/fa6";
import logo from "@/images/jd-logo.png";
import { AMALTAS_EMAIL, DESTINN_EMAIL, LINKS, PHONES, TAGLINE } from "@/lib/site";

const linkCls = "text-sand no-underline hover:underline hover:decoration-marigold";

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <h2 className="mb-3 font-sans text-label font-semibold tracking-[0.14em] text-sand-soft uppercase">{title}</h2>
      <ul className="grid gap-2.5 text-[18px]">{children}</ul>
    </div>
  );
}

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} target="_blank" rel="noopener noreferrer" className={linkCls}>
      {children} <span aria-hidden="true">↗</span>
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-sand-line bg-forest-deep px-(--gutter) pt-14 pb-10 text-sand-soft">
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-x-8 gap-y-8 min-[461px]:grid-cols-2 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.05fr)_minmax(0,0.75fr)_minmax(0,1.5fr)] xl:grid-cols-[minmax(0,0.82fr)_minmax(0,0.85fr)_minmax(0,1.02fr)_minmax(0,0.68fr)_minmax(340px,1.4fr)] lg:gap-x-6 xl:gap-x-7">
        <div className="flex min-w-0 flex-col items-center text-center min-[461px]:col-span-2 lg:col-span-full xl:col-span-1">
          <Image src={logo} alt="Jungle Diaries" width={132} height={132} className="size-[124px] sm:size-[132px]" />
          <p className="mt-4 max-w-[18ch] text-center font-display text-h3 text-sand">
            {TAGLINE}
          </p>
        </div>
        <Col title="Our Villa">
          <li><Link href="/amaltas-villa" className={linkCls}>Amaltas Villa</Link></li>
          <li><Ext href={LINKS.amaltasSite}>amaltasvilla.com</Ext></li>
          <li><Ext href={LINKS.amaltasInstagram}>Amaltas on Instagram</Ext></li>
        </Col>
        <Col title="Our Retreat">
          <li><Link href="/destinn-dhela-retreat" className={linkCls}>Destinn Dhela Retreat</Link></li>
          <li><Ext href={LINKS.destinnSite}>destindhellaretreat.com</Ext></li>
          <li><Ext href={LINKS.destinnInstagram}>Destinn Dhela on Instagram</Ext></li>
        </Col>
        <Col title="Explore">
          <li><Link href="/about" className={linkCls}>About Us</Link></li>
          <li><Link href="/gallery" className={linkCls}>Gallery</Link></li>
          <li><Link href="/safaris" className={linkCls}>Safaris &amp; Journeys</Link></li>
          <li><Link href="/contact-us" className={linkCls}>Contact Us</Link></li>
        </Col>
        <Col title="Reservations">
          {PHONES.map((phone) => (
            <li key={phone} className="tabular-nums">
              <Link
                href={`tel:${phone.replace(/[\s-]/g, "")}`}
                className="inline-flex items-center gap-2.5 text-sand no-underline hover:underline hover:decoration-marigold"
              >
                <FaPhone className="size-3.5 flex-none text-marigold" aria-hidden="true" />
                <span>{phone}</span>
              </Link>
            </li>
          ))}
          <li className="flex items-start gap-2.5">
            <FaEnvelope className="mt-1 size-3.5 flex-none text-marigold" aria-hidden="true" />
            <div className="grid min-w-0 gap-1">
              <div className="min-[380px]:whitespace-nowrap">
                <Link
                  href={`mailto:${AMALTAS_EMAIL}`}
                  className="text-sand no-underline break-all min-[380px]:break-normal hover:underline hover:decoration-marigold"
                >
                  {AMALTAS_EMAIL}
                </Link>
                <span className="text-sand">,</span>
              </div>
              <Link
                href={`mailto:${DESTINN_EMAIL}`}
                className="text-sand no-underline break-all min-[380px]:break-normal min-[380px]:whitespace-nowrap hover:underline hover:decoration-marigold"
              >
                {DESTINN_EMAIL}
              </Link>
            </div>
          </li>
          <li className="flex items-start gap-2.5 text-sand">
            <FaLocationDot className="mt-1 size-3.5 flex-none text-marigold" aria-hidden="true" />
            <Link
              href={LINKS.directions}
              target="_blank"
              rel="noopener noreferrer"
              title="Get directions on Google Maps"
              className={linkCls}
            >
              Himmatpur Dotiyal, Dhela Road, Ramnagar, Uttarakhand
            </Link>
          </li>
        </Col>
        <div className="col-span-full flex flex-wrap justify-between gap-x-5 gap-y-2 border-t border-sand-line pt-[22px] text-[0.875rem]">
          <span>© {new Date().getFullYear()} Jungle Diaries · Ramnagar, Jim Corbett, Uttarakhand</span>
          <span>Wildlife with responsibility</span>
        </div>
      </div>
    </footer>
  );
}
