import { Deity } from "@shared/schema";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Share, Link } from "lucide-react";

interface DeityModalProps {
  deity: Deity | null;
  open: boolean;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

interface FieldProps {
  label: string;
  value?: string | string[];
  testId?: string;
}

function Field({ label, value, testId }: FieldProps) {
  if (!value || (Array.isArray(value) && value.length === 0)) return null;
  
  const displayValue = Array.isArray(value) ? value.join(", ") : value;
  
  return (
    <div>
      <h4 className="text-sm font-medium text-white/60 uppercase tracking-wider mb-3">
        {label}
      </h4>
      <p className="text-white/90 leading-relaxed" data-testid={testId}>
        {displayValue}
      </p>
    </div>
  );
}

export default function DeityModal({ deity, open, onClose, isFavorite, onToggleFavorite }: DeityModalProps) {
  if (!deity) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="cosmic-modal max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-mystical-500 to-ethereal-500 flex items-center justify-center text-xl">
                🜍
              </div>
              <div>
                <DialogTitle className="text-2xl font-bold text-white" data-testid="text-modal-deity-name">
                  {deity.name}
                </DialogTitle>
                <p className="text-mystical-300" data-testid="text-modal-culture">
                  {deity.culture}
                </p>
              </div>
            </div>
          </div>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Quick Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-medium text-white/60 uppercase tracking-wider mb-3">
                Sacred Domains
              </h4>
              <div className="flex flex-wrap gap-2">
                {deity.domains.map((domain) => (
                  <Badge
                    key={domain}
                    className="px-3 py-1 text-sm font-medium rounded-full bg-mystical-600/30 text-mystical-200 border border-mystical-500/50"
                    data-testid={`badge-modal-domain-${domain}`}
                  >
                    {domain}
                  </Badge>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-white/60 uppercase tracking-wider mb-3">
                Elements
              </h4>
              <div className="flex flex-wrap gap-2">
                {deity.elements.map((element) => (
                  <Badge
                    key={element}
                    className="px-3 py-1 text-sm font-medium rounded-full bg-white/10 text-white/80 border border-white/20"
                    data-testid={`badge-modal-element-${element}`}
                  >
                    {element}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          
          <Field 
            label="Epithets" 
            value={deity.epithets} 
            testId="text-modal-epithets"
          />
          
          <Field 
            label="Sacred Symbols" 
            value={deity.symbols} 
            testId="text-modal-symbols"
          />
          
          <Field 
            label="Offerings & Ways to Work" 
            value={deity.offerings} 
            testId="text-modal-offerings"
          />
          
          <Field 
            label="Cautions & Ethics" 
            value={deity.cautions} 
            testId="text-modal-cautions"
          />
          
          <Field 
            label="Stories & Myth Highlights" 
            value={deity.stories} 
            testId="text-modal-stories"
          />
          
          {deity.whyMatters && (
            <div>
              <h4 className="text-sm font-medium text-white/60 uppercase tracking-wider mb-3">
                Why They Matter in Remembrance
              </h4>
              <p className="text-white/90 leading-relaxed italic" data-testid="text-modal-why-matters">
                "{deity.whyMatters}"
              </p>
            </div>
          )}
          
          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 pt-6 border-t border-white/10">
            <Button
              onClick={onToggleFavorite}
              className={`flex-1 px-4 py-3 rounded-xl font-medium transition-colors border ${
                isFavorite
                  ? "bg-sacred-600/50 hover:bg-sacred-600/70 text-sacred-200 border-sacred-500/50"
                  : "bg-mystical-600/30 hover:bg-mystical-600/50 text-mystical-200 border-mystical-500/50"
              }`}
              data-testid="button-modal-favorite"
            >
              <Star className={`mr-2 w-4 h-4 ${isFavorite ? "fill-current" : ""}`} />
              {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
            </Button>
            <Button
              className="flex-1 px-4 py-3 rounded-xl bg-ethereal-600/30 hover:bg-ethereal-600/50 text-ethereal-200 font-medium transition-colors border border-ethereal-500/50"
              data-testid="button-modal-share"
            >
              <Share className="mr-2 w-4 h-4" />
              Share Deity
            </Button>
            <Button
              className="flex-1 px-4 py-3 rounded-xl bg-sacred-600/30 hover:bg-sacred-600/50 text-sacred-200 font-medium transition-colors border border-sacred-500/50"
              data-testid="button-modal-related"
            >
              <Link className="mr-2 w-4 h-4" />
              Related Deities
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
