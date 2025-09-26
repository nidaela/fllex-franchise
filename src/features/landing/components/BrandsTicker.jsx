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
    <li className="group flex h-12 items-center justify-center px-6">
      <span className="sr-only">{name}</span>
      {Icon ? (
        <Icon
          aria-hidden="true"
          className="brand-icon h-7 w-[90px] transition-colors duration-200"
        />
      ) : (
        <img
          src={fallbackSrc}
          alt=""
          aria-hidden="true"
          className="h-7 w-[90px] object-contain opacity-80 transition-opacity duration-200 group-hover:opacity-100"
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
    <section className="gm-brands mx-auto max-w-7xl px-4">
      <h3 className="mb-6 text-center text-sm font-semibold text-slate-500">Supported brands</h3>

      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white/70 py-6 mask-fade-x">
        <div className="flex w-[200%] animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map(dup => (
            <ul
              key={dup}
              className="flex w-1/2 shrink-0 items-center justify-evenly"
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
    </section>
  );
}
