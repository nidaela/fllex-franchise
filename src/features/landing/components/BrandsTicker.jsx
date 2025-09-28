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
      {Icon ? (
        <Icon
          aria-label={name}
          className="h-12 md:h-14 lg:h-16 text-slate-500 hover:text-slate-700 transition-colors opacity-70"
          role="img"
        />
      ) : (
        <img
          src={fallbackSrc}
          alt={name}
          className="h-12 md:h-14 lg:h-16 w-auto max-h-16 object-contain transition-opacity duration-200 group-hover:opacity-100 opacity-70"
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
      id="supported-brands"
      aria-labelledby="supported-brands-title"
      className="w-full py-10 md:py-12 lg:py-14"
    >
      <div className="max-w-screen-xl mx-auto px-4 md:px-6">
        {/* Título visible */}
        <h3
          id="supported-brands-title"
          className="text-lg md:text-xl lg:text-2xl font-medium leading-tight text-slate-900 text-center mb-4 md:mb-6"
          aria-label="Supported brands"
        >
          Supported brands
        </h3>

        {/* Carril con máscara lateral y pausa al hover */}
        <div
          className="brands-viewport relative overflow-hidden mx-auto"
          aria-hidden="false"
          aria-labelledby="supported-brands-title"
        >
          <div className="brands-track" aria-hidden="true">
            {/* PISTA 1: reutiliza los componentes actuales */}
            <ul role="list" className="brands-row">
              {items.map(({ name, Icon, fallbackSrc }) => (
                <BrandItem key={`1-${name}`} name={name} Icon={Icon} fallbackSrc={fallbackSrc} />
              ))}
            </ul>

            {/* PISTA 2: duplicada para bucle sin cortes */}
            <ul role="list" className="brands-row" aria-hidden="true">
              {items.map(({ name, Icon, fallbackSrc }) => (
                <BrandItem key={`2-${name}`} name={name} Icon={Icon} fallbackSrc={fallbackSrc} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
