interface FooterProps {
  quickLinks: string[];
  supportLinks: string[];
}

export default function Footer({ quickLinks, supportLinks }: FooterProps) {
  return (
    <footer className="px-5 pt-16 pb-5 mt-20 bg-gray-900 text-[white]">
      <div className="mx-auto my-0 max-w-[1200px]">
        <div className="grid gap-10 mb-10 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
          <div>
            <h3 className="mb-4 text-2xl font-bold text-sky-600">
              TravelWorld
            </h3>
            <p className="text-sm leading-relaxed text-stone-300">
              Your gateway to unforgettable adventures around the globe.
              Explore, experience, and create memories that last forever.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-lg font-semibold">Quick Links</h4>
            <ul className="p-0 m-0">
              {quickLinks?.map((link, index) => (
                <li className="mb-3" key={index}>
                  <a
                    className="text-sm no-underline duration-[0.3s] ease-[ease] text-stone-300 transition-[color]"
                    href="#"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-lg font-semibold">Support</h4>
            <ul className="p-0 m-0">
              {supportLinks?.map((link, index) => (
                <li className="mb-3" key={index}>
                  <a
                    className="text-sm no-underline duration-[0.3s] ease-[ease] text-stone-300 transition-[color]"
                    href="#"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="pt-5 text-sm text-center border-t border-solid border-t-zinc-800 text-zinc-500">
          <p className="m-0">
            © 2024 TravelWorld. All rights reserved. Made with ❤️ for
            travelers.
          </p>
        </div>
      </div>
    </footer>
  );
}
