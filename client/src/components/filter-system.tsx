import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface FilterSystemProps {
  culture: string;
  setCulture: (value: string) => void;
  domain: string;
  setDomain: (value: string) => void;
  element: string;
  setElement: (value: string) => void;
  cultures: string[];
  domains: string[];
  elements: string[];
  resultCount: number;
}

export default function FilterSystem({
  culture,
  setCulture,
  domain,
  setDomain,
  element,
  setElement,
  cultures,
  domains,
  elements,
  resultCount,
}: FilterSystemProps) {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-6 py-8">
      {/* Filter Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Culture Filter */}
        <div>
          <label className="block text-sm font-medium text-white/80 mb-3">
            Culture & Tradition
          </label>
          <Select value={culture} onValueChange={setCulture}>
            <SelectTrigger 
              className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 focus:border-mystical-400 text-white"
              data-testid="select-culture"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-cosmic-900 border-white/20">
              {cultures.map((cult) => (
                <SelectItem key={cult} value={cult} className="text-white hover:bg-white/10">
                  {cult}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        {/* Domain Filter */}
        <div>
          <label className="block text-sm font-medium text-white/80 mb-3">
            Sacred Domain
          </label>
          <Select value={domain} onValueChange={setDomain}>
            <SelectTrigger 
              className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 focus:border-mystical-400 text-white"
              data-testid="select-domain"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-cosmic-900 border-white/20">
              {domains.map((dom) => (
                <SelectItem key={dom} value={dom} className="text-white hover:bg-white/10">
                  {dom}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        {/* Element Filter */}
        <div>
          <label className="block text-sm font-medium text-white/80 mb-3">
            Elemental Association
          </label>
          <Select value={element} onValueChange={setElement}>
            <SelectTrigger 
              className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 focus:border-mystical-400 text-white"
              data-testid="select-element"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-cosmic-900 border-white/20">
              {elements.map((elem) => (
                <SelectItem key={elem} value={elem} className="text-white hover:bg-white/10">
                  {elem}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-white/60 text-sm" data-testid="text-result-count">
          <span className="font-medium">{resultCount}</span> deities found
        </p>
      </div>
    </section>
  );
}
