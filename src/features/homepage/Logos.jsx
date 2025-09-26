const logos = [
  { name: "Samsung", logo: "S" },
  { name: "Apple", logo: "A" },
  { name: "Xiaomi", logo: "X" },
  { name: "Huawei", logo: "H" },
  { name: "Oppo", logo: "O" },
  { name: "Vivo", logo: "V" },
];

function Logos() {
  return (
    <section className="py-16 bg-surface">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-semibold text-ink mb-4">Trusted by Leading Brands</h2>
          <p className="text-muted">Our platform works with all major smartphone manufacturers</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {logos.map((brand, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-4 rounded-lg bg-elev hover:bg-elev/80 transition-colors"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <span className="text-xl font-bold text-accent">{brand.logo}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Logos;
