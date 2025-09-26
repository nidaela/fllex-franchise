import Button from "@/components/ui/Button";

const pricingPlans = [
  {
    name: "Starter",
    price: "$99",
    period: "per month",
    description: "Perfect for small merchants getting started",
    features: [
      "Up to 100 transactions/month",
      "Basic KYC verification",
      "Device-lock management",
      "Email support",
      "Basic analytics",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Professional",
    price: "$299",
    period: "per month",
    description: "Ideal for growing businesses",
    features: [
      "Up to 1,000 transactions/month",
      "Advanced KYC & risk scoring",
      "Full device-lock suite",
      "Priority support",
      "Advanced analytics & reporting",
      "API access",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "contact us",
    description: "For large-scale operations",
    features: [
      "Unlimited transactions",
      "Custom KYC workflows",
      "White-label solutions",
      "Dedicated support",
      "Custom integrations",
      "SLA guarantees",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

function Pricing() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-muted max-w-3xl mx-auto">
            Choose the plan that fits your business needs. All plans include our core device-lock
            financing technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`card p-8 relative ${plan.popular ? "ring-2 ring-accent shadow-lg" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent text-ink px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-ink mb-2">{plan.name}</h3>
                <p className="text-muted mb-4">{plan.description}</p>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-ink">{plan.price}</span>
                  <span className="text-muted ml-2">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <svg
                      className="w-5 h-5 text-accent mr-3 mt-0.5 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-muted">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button className="w-full" variant={plan.popular ? "primary" : "outline"}>
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Pricing;
