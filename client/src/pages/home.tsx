import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Deity } from "@shared/schema";
import DeityCard from "@/components/deity-card";
import DeityModal from "@/components/deity-modal";
import FilterSystem from "@/components/filter-system";
import CosmicBackground from "@/components/cosmic-background";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Search, Upload, Star, Shuffle, Heart } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setStoredValue = (value: T) => {
    try {
      setValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Failed to save to localStorage:", error);
    }
  };

  return [value, setStoredValue] as const;
}

export default function Home() {
  const [, setLocation] = useLocation();
  const [query, setQuery] = useState("");
  const [culture, setCulture] = useState("All");
  const [domain, setDomain] = useState("All");
  const [element, setElement] = useState("All");
  const [selectedDeity, setSelectedDeity] = useState<Deity | null>(null);
  const [favorites, setFavorites] = useLocalStorage<string[]>("jr_deity_favorites", []);
  const [showImporter, setShowImporter] = useState(false);
  const [importData, setImportData] = useState("");
  const { toast } = useToast();

  const { data: deities = [], isLoading } = useQuery<Deity[]>({
    queryKey: ["/api/deities"],
  });

  const cultures = useMemo(() => {
    const uniqueCultures = [...new Set(deities.map(d => d.culture))].sort();
    return ["All", ...uniqueCultures];
  }, [deities]);

  const domains = useMemo(() => {
    const uniqueDomains = [...new Set(deities.flatMap(d => d.domains))].sort();
    return ["All", ...uniqueDomains];
  }, [deities]);

  const elements = useMemo(() => {
    const uniqueElements = [...new Set(deities.flatMap(d => d.elements))].sort();
    return ["All", ...uniqueElements];
  }, [deities]);

  const filteredDeities = useMemo(() => {
    return deities.filter(deity => {
      if (culture !== "All" && deity.culture !== culture) return false;
      if (domain !== "All" && !deity.domains.includes(domain)) return false;
      if (element !== "All" && !deity.elements.includes(element)) return false;
      
      if (query) {
        const searchText = [
          deity.name,
          deity.culture,
          ...deity.domains,
          ...deity.elements,
          ...deity.symbols,
          ...deity.epithets,
          deity.whyMatters || "",
          ...deity.stories,
        ].join(" ").toLowerCase();
        
        return searchText.includes(query.toLowerCase());
      }
      
      return true;
    });
  }, [deities, culture, domain, element, query]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  const getRandomDeity = () => {
    if (filteredDeities.length > 0) {
      const randomIndex = Math.floor(Math.random() * filteredDeities.length);
      setSelectedDeity(filteredDeities[randomIndex]);
    }
  };

  const handleImport = async () => {
    try {
      const parsed = JSON.parse(importData);
      const deitiesArray = Array.isArray(parsed) ? parsed : [parsed];
      
      const response = await apiRequest("POST", "/api/deities/import", deitiesArray);
      const result = await response.json();
      
      toast({
        title: "Import Successful",
        description: result.message,
      });
      
      setImportData("");
      setShowImporter(false);
      window.location.reload(); // Simple refresh to update data
    } catch (error) {
      toast({
        title: "Import Failed",
        description: "Invalid JSON format or server error",
        variant: "destructive",
      });
    }
  };

  const quickDomains = ["Love", "Wisdom", "War", "Magic", "Healing", "Death", "Protection", "Sun"];

  if (isLoading) {
    return (
      <div className="min-h-screen cosmic-bg flex items-center justify-center">
        <CosmicBackground />
        <div className="text-white text-xl">Loading the cosmic library...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen cosmic-bg text-white relative">
      <CosmicBackground />
      
      {/* Header */}
      <header className="relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-12">
          {/* Navigation */}
          <nav className="flex items-center justify-between mb-12">
            <div className="flex items-center space-x-3">
              <img 
                src="@assets/file_00000000c960622fb04259ea2b76c07a_1755552383448.webp" 
                alt="Jakintza Ruha Logo" 
                className="w-12 h-12 object-contain"
                data-testid="logo-jakintza-ruha"
              />
              <div>
                <h1 className="text-xl font-bold tracking-wide">Jakintza Ruha</h1>
                <p className="text-sm text-white/60">Where Wisdom Becomes Magic</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="icon"
                className="filter-pill hover:bg-white/20"
                onClick={() => {/* TODO: Filter by favorites */}}
                data-testid="button-favorites"
              >
                <Heart className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon" 
                className="filter-pill hover:bg-white/20"
                data-testid="button-theme"
              >
                <Star className="w-5 h-5" />
              </Button>
            </div>
          </nav>
          
          {/* Hero Content */}
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-white via-mystical-300 to-ethereal-300 bg-clip-text text-transparent">
              The Living Codex
            </h2>
            <h3 className="text-2xl md:text-4xl font-bold mb-6 text-white/90">
              of Deities
            </h3>
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              Explore the sacred wisdom of divine beings from cultures across the world. 
              Search by tradition, domain, or element to discover the perfect deity for your spiritual practice.
            </p>
          </div>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search by name, culture, symbols, or stories..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 focus:border-mystical-400 focus:ring-2 focus:ring-mystical-400/50 text-white placeholder-white/60 text-lg"
                data-testid="input-search"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 transform -translate-y-1/2 hover:bg-white/20"
                data-testid="button-search"
              >
                <Search className="w-6 h-6 text-white/70" />
              </Button>
            </div>
            
            {/* Quick Actions */}
            <div className="flex justify-center mt-6 space-x-4">
              <Button
                variant="ghost"
                className="filter-pill px-4 py-2 hover:bg-white/20 text-sm font-medium"
                onClick={() => setLocation("/deck")}
                data-testid="button-study-deck"
              >
                <Shuffle className="mr-2 w-4 h-4" />
                Study Deck
              </Button>
              <Button
                variant="ghost"
                className="filter-pill px-4 py-2 hover:bg-white/20 text-sm font-medium"
                onClick={() => setShowImporter(true)}
                data-testid="button-import"
              >
                <Upload className="mr-2 w-4 h-4" />
                Import JSON
              </Button>
              <Button
                variant="ghost"
                className="filter-pill px-4 py-2 hover:bg-white/20 text-sm font-medium"
                data-testid="button-view-favorites"
              >
                <Star className="mr-2 w-4 h-4" />
                View Favorites ({favorites.length})
              </Button>
              <Button
                variant="ghost"
                className="filter-pill px-4 py-2 hover:bg-white/20 text-sm font-medium"
                onClick={getRandomDeity}
                data-testid="button-random"
              >
                <Shuffle className="mr-2 w-4 h-4" />
                Random Deity
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Filter System */}
      <FilterSystem
        culture={culture}
        setCulture={setCulture}
        domain={domain}
        setDomain={setDomain}
        element={element}
        setElement={setElement}
        cultures={cultures}
        domains={domains}
        elements={elements}
        resultCount={filteredDeities.length}
      />

      {/* Quick Domain Pills */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-6">
        <div className="flex flex-wrap gap-3 mb-4">
          {quickDomains.map((quickDomain) => (
            <Button
              key={quickDomain}
              variant="ghost"
              className={`filter-pill px-4 py-2 rounded-full text-sm font-medium transition-all ${
                domain === quickDomain ? "filter-pill-active" : "hover:bg-white/20"
              }`}
              onClick={() => setDomain(domain === quickDomain ? "All" : quickDomain)}
              data-testid={`pill-${quickDomain.toLowerCase()}`}
            >
              {quickDomain}
            </Button>
          ))}
        </div>
      </section>

      {/* Deity Grid */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pb-20">
        {filteredDeities.length === 0 ? (
          <div className="text-center text-white/70 mt-16">
            <p className="text-xl mb-4">No deities found matching your criteria</p>
            <p>Try adjusting your filters or search terms</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredDeities.map((deity) => (
              <DeityCard
                key={deity.id}
                deity={deity}
                isFavorite={favorites.includes(deity.id)}
                onToggleFavorite={() => toggleFavorite(deity.id)}
                onSelect={() => setSelectedDeity(deity)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Deity Modal */}
      <DeityModal
        deity={selectedDeity}
        open={!!selectedDeity}
        onClose={() => setSelectedDeity(null)}
        isFavorite={selectedDeity ? favorites.includes(selectedDeity.id) : false}
        onToggleFavorite={() => selectedDeity && toggleFavorite(selectedDeity.id)}
      />

      {/* Import Modal */}
      <Dialog open={showImporter} onOpenChange={setShowImporter}>
        <DialogContent className="cosmic-modal max-w-2xl">
          <DialogHeader>
            <DialogTitle>Import Deities JSON</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-white/80">
              Paste an array of deity objects. New deities will be added to the database.
            </p>
            <Textarea
              value={importData}
              onChange={(e) => setImportData(e.target.value)}
              placeholder='[{"name": "Hecate", "culture": "Greek", "domains": ["Magic","Crossroads"], "elements": ["Aether"], "symbols": ["Keys","Torches"], "epithets": ["Propylaia"], "offerings": ["Keys","Black dogs"], "cautions": ["Approach with respect"], "stories": ["Guardian of liminal spaces"], "whyMatters": "Restores the sanctity of witchcraft."}]'
              className="min-h-[200px] bg-black/40 border-white/10 text-white font-mono text-sm"
              data-testid="textarea-import"
            />
            <div className="flex justify-end gap-4">
              <Button
                variant="ghost"
                onClick={() => setShowImporter(false)}
                data-testid="button-cancel-import"
              >
                Cancel
              </Button>
              <Button
                onClick={handleImport}
                className="bg-mystical-600 hover:bg-mystical-500"
                data-testid="button-confirm-import"
              >
                Import
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-white/5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center">
            <p className="text-white/60 text-sm mb-4">
              © 2024 Jakintza Ruha. Built with reverence for all spiritual traditions.
            </p>
            <p className="text-white/40 text-xs">
              {deities.length} deities preserved • {filteredDeities.length} currently displayed
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
