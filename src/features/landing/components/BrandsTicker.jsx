import {
  SiApple,
  SiSamsung,
  SiXiaomi,
  SiHuawei,
  SiHonor,
  SiNokia,
  SiOppo,
  SiLenovo,
  SiVivo,
} from "react-icons/si";

// BrandItem component with fallback SVG support
function BrandItem({ name, Icon, fallbackSrc }) {
  return (
    <li className="group flex items-center justify-center">
      <span className="sr-only">{name}</span>
      {Icon ? (
        <Icon
          aria-label={name}
          className="h-7 w-auto sm:h-8 md:h-10 lg:h-12 xl:h-14 text-slate-500 hover:text-slate-700 transition-colors"
          role="img"
        />
      ) : (
        <img
          src={fallbackSrc}
          alt={name}
          className="h-7 sm:h-8 md:h-10 lg:h-12 xl:h-14 w-auto object-contain opacity-80 transition-opacity duration-200 group-hover:opacity-100"
          loading="lazy"
          decoding="async"
        />
      )}
    </li>
  );
}

// Define the list of brands with proper icon mappings
const BRANDS = [
  { name: "Apple", Icon: SiApple },
  { name: "Samsung", Icon: SiSamsung },
  { name: "Xiaomi", Icon: SiXiaomi },
  { name: "Huawei", Icon: SiHuawei },
  { name: "Honor", Icon: SiHonor, fallbackSrc: "/logos/honor.svg" },
  { name: "Nokia", Icon: SiNokia },
  { name: "OPPO", Icon: SiOppo },
  { name: "Infinix", Icon: null, fallbackSrc: "/logos/infinix.svg" },
  { name: "TECNO", Icon: null, fallbackSrc: "/logos/tecno.svg" },
  { name: "realme", Icon: null, fallbackSrc: "/logos/realme.svg" },
  { name: "Lenovo", Icon: SiLenovo, fallbackSrc: "/logos/lenovo.svg" },
  { name: "vivo", Icon: SiVivo },
];

export default function BrandsTicker() {
  const items = Array.isArray(BRANDS) ? BRANDS : [];

  return (
    <section
      id="brands"
      aria-labelledby="brands-title"
      className="w-full overflow-hidden py-10 sm:py-12 md:py-16 bg-transparent"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h3
          id="brands-title"
          className="text-center font-semibold tracking-tight text-slate-800/90
                     text-xl sm:text-2xl md:text-3xl"
        >
          Supported brands
        </h3>

        {/* track del carrusel */}
        <div
          className="relative mt-8 sm:mt-10"
          role="region"
          aria-roledescription="carousel"
          aria-label="Supported brands logos"
        >
          <div className="flex w-[200%] animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
            {[0, 1].map(dup => (
              <ul
                key={dup}
                className="flex w-1/2 shrink-0 items-center gap-8 sm:gap-10 md:gap-12 lg:gap-14"
                aria-hidden={dup === 1 ? "true" : "false"}
              >
                {items.map(({ name, Icon, fallbackSrc }) => (
                  <BrandItem
                    key={`${dup}-${name}`}
                    name={name}
                    Icon={Icon}
                    fallbackSrc={fallbackSrc}
                  />
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
