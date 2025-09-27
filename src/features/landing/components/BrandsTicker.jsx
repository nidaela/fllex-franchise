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
          className="text-slate-500 hover:text-slate-700 transition-colors"
          role="img"
        />
      ) : (
        <img
          src={fallbackSrc}
          alt={name}
          className="w-auto object-contain transition-opacity duration-200 group-hover:opacity-100"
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
      role="region"
      aria-label="Supported brands"
      className="brands mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8"
    >
      {/* Título accesible */}
      <h2 className="text-center text-xl md:text-2xl font-semibold text-slate-800 mb-6">
        Supported brands
      </h2>

      {/* Carril con máscara lateral y pausa al hover */}
      <div className="brands-viewport relative overflow-hidden mx-auto" aria-hidden="false">
        <div className="brands-track" aria-hidden="true">
          {/* PISTA 1: reutiliza los componentes actuales */}
          <ul className="brands-row">
            {items.map(({ name, Icon, fallbackSrc }) => (
              <BrandItem key={`1-${name}`} name={name} Icon={Icon} fallbackSrc={fallbackSrc} />
            ))}
          </ul>

          {/* PISTA 2: duplicada para bucle sin cortes */}
          <ul className="brands-row" aria-hidden="true">
            {items.map(({ name, Icon, fallbackSrc }) => (
              <BrandItem key={`2-${name}`} name={name} Icon={Icon} fallbackSrc={fallbackSrc} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
