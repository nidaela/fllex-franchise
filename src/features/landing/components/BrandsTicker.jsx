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

// 1) IMPORTS SEGUROS
// Usa rutas relativas si no existe alias @
import InfinixIcon from "../../../logos/infinix.svg?react";
import TecnoIcon from "../../../logos/tecno.svg?react";
import RealmeIcon from "../../../logos/realme.svg?react";

// Fallbacks en /public/logos por si el import de componente falla en tiempo de ejecución:
const FALLBACKS = {
  infinix: "/logos/infinix-fixed.svg",
  tecno: "/logos/tecno.svg",
  realme: "/logos/realme.svg",
};

// 2) RENDER SEGURO (try/catch + fallback IMG)
function BrandIcon({ Icon, name, fallback }) {
  // Para Infinix, usar directamente el fallback SVG para asegurar que las letras "i" se muestren
  if (name === "Infinix") {
    return (
      <img
        loading="lazy"
        decoding="async"
        alt={name}
        src={fallback}
        className="brand-logo brand-logo--img h-8 md:h-9"
        style={{
          height: "32px",
          width: "auto",
        }}
      />
    );
  }

  try {
    if (Icon && typeof Icon === "function") {
      return (
        <Icon
          role="img"
          aria-label={name}
          className="brand-logo h-8 md:h-9"
          style={{
            color: "#cbd5e1",
            fill: "currentColor",
            stroke: "none",
          }}
        />
      );
    }
  } catch (e) {
    console.warn(`SVG component failed for ${name}, using IMG fallback.`, e);
  }
  // fallback img siempre presente
  return (
    <img
      loading="lazy"
      decoding="async"
      alt={name}
      src={fallback}
      className="brand-logo brand-logo--img h-8 md:h-9"
      style={{
        filter: "grayscale(1) brightness(0.85)",
        opacity: 0.95,
      }}
    />
  );
}

// BrandItem component with fallback SVG support
function BrandItem({ name, Icon, fallback }) {
  return (
    <li className="brand-item">
      <BrandIcon Icon={Icon} name={name} fallback={fallback} />
    </li>
  );
}

// 3) ARRAY BRANDS: componente + fallback url SIEMPRE
const BRANDS = [
  { name: "Apple", Icon: SiApple },
  { name: "Samsung", Icon: SiSamsung },
  { name: "Xiaomi", Icon: SiXiaomi },
  { name: "Huawei", Icon: SiHuawei },
  { name: "Honor", Icon: SiHonor, fallback: "/logos/honor.svg" },
  { name: "Nokia", Icon: SiNokia },
  { name: "OPPO", Icon: SiOppo },
  // Asegura estos tres con Icon + fallback
  { name: "Infinix", Icon: InfinixIcon, fallback: FALLBACKS.infinix },
  { name: "TECNO", Icon: TecnoIcon, fallback: FALLBACKS.tecno },
  { name: "realme", Icon: RealmeIcon, fallback: FALLBACKS.realme },
  { name: "Lenovo", Icon: SiLenovo, fallback: "/logos/lenovo.svg" },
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
              {items.map(({ name, Icon, fallback }) => (
                <BrandItem key={`1-${name}`} name={name} Icon={Icon} fallback={fallback} />
              ))}
            </ul>

            {/* PISTA 2: duplicada para bucle sin cortes */}
            <ul role="list" className="brands-row" aria-hidden="true">
              {items.map(({ name, Icon, fallback }) => (
                <BrandItem key={`2-${name}`} name={name} Icon={Icon} fallback={fallback} />
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* CSS específico para forzar el color correcto */}
      <style>{`
        /* Forzar color específico para logos que no son imágenes */
        .brands-row .brand-logo:not(.brand-logo--img),
        .brands-row .brand-logo:not(.brand-logo--img) svg,
        .brands-row .brand-logo:not(.brand-logo--img) path,
        .brands-row .brand-logo:not(.brand-logo--img) polygon,
        .brands-row .brand-logo:not(.brand-logo--img) g,
        .brands-row .brand-logo:not(.brand-logo--img) circle {
          color: #cbd5e1 !important;
          fill: currentColor !important;
          stroke: none !important;
          display: block !important;
          visibility: visible !important;
          opacity: 1 !important;
        }

        /* Para imágenes SVG, mantener el color original del SVG */
        .brands-row .brand-logo--img {
          display: block !important;
          visibility: visible !important;
          opacity: 1 !important;
        }
      `}</style>
    </section>
  );
}
