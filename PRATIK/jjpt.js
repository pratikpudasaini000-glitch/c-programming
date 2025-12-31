import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface CreatureCardProps {
  id: string;
  name: string;
  image: string;
  description: string;
  category: string;
}

const CreatureCard = ({ id, name, image, description, category }: CreatureCardProps) => {
  return (
    <div className="group relative overflow-hidden rounded-lg border border-primary/20 bg-card/50 backdrop-blur-sm transition-all duration-500 hover:border-primary/50 hover:shadow-[0_0_30px_hsl(var(--primary)/0.2)]">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60" />
        
        {/* Category Badge */}
        <span className="absolute top-3 right-3 md:top-4 md:right-4 px-2 md:px-3 py-1 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full text-[10px] md:text-xs font-heading uppercase tracking-wider text-primary">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 md:p-6 space-y-3 md:space-y-4">
        <h3 className="font-heading text-xl md:text-2xl text-gradient-gold tracking-wide">
          {name}
        </h3>
        <p className="text-foreground/70 text-xs md:text-sm leading-relaxed line-clamp-3">
          {description}
        </p>
        <Link to={`/creature/${id}`}>
          <Button variant="discover" size="sm" className="w-full mt-2">
            Discover More
          </Button>
        </Link>
      </div>

      {/* Decorative Corner */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary/40 rounded-tl-lg" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary/40 rounded-br-lg" />
    </div>
  );
};

export default CreatureCard;
