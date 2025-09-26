import { Link } from "react-router-dom";
import Button from "@/components/ui/Button";

function CTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-accent to-accent/80">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-ink mb-6">
            Ready to Transform Your Business?
          </h2>

          <p className="text-xl text-ink/80 mb-8 max-w-2xl mx-auto">
            Join hundreds of merchants already using GetMobi to offer secure, scalable smartphone
            financing in emerging markets.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" variant="secondary">
                Start Free Trial
              </Button>
            </Link>
            <Link to="/pricing">
              <Button
                size="lg"
                variant="outline"
                className="border-ink text-ink hover:bg-ink hover:text-accent"
              >
                View Pricing
              </Button>
            </Link>
          </div>

          <p className="text-ink/60 mt-6 text-sm">
            No setup fees • 30-day free trial • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}

export default CTA;
