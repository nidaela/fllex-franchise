import BrandsTicker from "../landing/components/BrandsTicker";

function Logos() {
  return (
    <section className="py-16 bg-surface">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-semibold text-ink mb-4">Trusted by Leading Brands</h2>
          <p className="text-muted">Our platform works with all major smartphone manufacturers</p>
        </div>

        <BrandsTicker />
      </div>
    </section>
  );
}

export default Logos;
