import { Deity } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";

interface DeityCardProps {
  deity: Deity;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onSelect: () => void;
}

export default function DeityCard({ deity, isFavorite, onToggleFavorite, onSelect }: DeityCardProps) {
  return (
    <div 
      className="deity-card rounded-2xl p-6 hover:scale-105 transition-all duration-300 animate-float group cursor-pointer"
      onClick={onSelect}
      data-testid={`card-deity-${deity.id}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold tracking-wide text-white" data-testid={`text-deity-name-${deity.id}`}>
            {deity.name}
          </h3>
          <p className="text-sm text-mystical-300" data-testid={`text-culture-${deity.id}`}>
            {deity.culture}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
          className={`p-2 rounded-full hover:bg-white/20 transition-colors ${
            isFavorite ? "text-sacred-400" : "text-white/40"
          }`}
          data-testid={`button-favorite-${deity.id}`}
        >
          <Star className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
        </Button>
      </div>
      
      {/* Deity Image Placeholder */}
      <div className="w-full h-40 rounded-xl mb-4 overflow-hidden bg-gradient-to-br from-mystical-600/20 to-ethereal-600/20 flex items-center justify-center">
        <span className="text-6xl opacity-60">🜍</span>
      </div>
      
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {deity.domains.slice(0, 3).map((domain) => (
            <Badge
              key={domain}
              className="px-2 py-1 text-xs font-medium rounded-full bg-mystical-600/30 text-mystical-200 border border-mystical-500/50"
              data-testid={`badge-domain-${domain}`}
            >
              {domain}
            </Badge>
          ))}
          {deity.domains.length > 3 && (
            <Badge className="px-2 py-1 text-xs font-medium rounded-full bg-white/10 text-white/80 border border-white/20">
              +{deity.domains.length - 3}
            </Badge>
          )}
        </div>
        
        <div className="flex flex-wrap gap-2">
          {deity.elements.map((element) => (
            <Badge
              key={element}
              className="px-2 py-1 text-xs font-medium rounded-full bg-white/10 text-white/80 border border-white/20"
              data-testid={`badge-element-${element}`}
            >
              {element}
            </Badge>
          ))}
        </div>
        
        {deity.symbols.length > 0 && (
          <p className="text-sm text-white/70 line-clamp-2" data-testid={`text-symbols-${deity.id}`}>
            <span className="text-white/90 font-medium">Symbols:</span> {deity.symbols.slice(0, 3).join(", ")}
            {deity.symbols.length > 3 && "..."}
          </p>
        )}
        
        {deity.whyMatters && (
          <p className="text-xs text-white/60 italic leading-relaxed line-clamp-3" data-testid={`text-why-matters-${deity.id}`}>
            "{deity.whyMatters}"
          </p>
        )}
      </div>
      
      {/* Subtle glow effect */}
      <div className="absolute -inset-1 opacity-0 group-hover:opacity-100 transition pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08),transparent_60%)]" />
    </div>
  );
}
