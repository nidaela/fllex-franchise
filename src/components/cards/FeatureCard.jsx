import { clsx } from "clsx";

const FeatureCard = ({ title, description, icon, className = "", ...props }) => {
  return (
    <div className={clsx("card p-6 hover:shadow-md transition-shadow", className)} {...props}>
      {icon && (
        <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-semibold text-ink mb-2">{title}</h3>
      <p className="text-muted">{description}</p>
    </div>
  );
};

export default FeatureCard;
