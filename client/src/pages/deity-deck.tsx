import React, { useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import type { Deity } from "@/../../shared/schema";

function useLocalStorage(key: string, initialValue: any) {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);

  return [value, setValue];
}

const distinct = (arr: string[]) => Array.from(new Set(arr)).sort((a, b) => a.localeCompare(b));

function Badge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border border-white/20 bg-white/5 backdrop-blur ${className}`}>
      {children}
    </span>
  );
}

function Pill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-3 py-1 text-sm border transition ${
        active
          ? "bg-white/20 border-white/30 text-white"
          : "bg-white/5 border-white/10 text-white/80 hover:bg-white/10"
      }`}
    >
      {label}
    </button>
  );
}

export default function DeityDeck() {
  const [, setLocation] = useLocation();
  const [favorites, setFavorites] = useLocalStorage("jr_deity_favorites", []);

  // Fetch deities data
  const { data = [], isLoading } = useQuery<Deity[]>({
    queryKey: ['/api/deities'],
  });

  // Filters + search
  const [query, setQuery] = useState("");
  const [culture, setCulture] = useState("All");
  const [domain, setDomain] = useState("All");
  const [element, setElement] = useState("All");

  const cultures = useMemo(
    () => ["All", ...distinct(data.map((d) => d.culture || "Unknown"))],
    [data]
  );
  const domains = useMemo(
    () => ["All", ...distinct(data.flatMap((d) => d.domains || []))],
    [data]
  );
  const elements = useMemo(
    () => ["All", ...distinct(data.flatMap((d) => d.elements || []))],
    [data]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.filter((d) => {
      if (culture !== "All" && (d.culture || "") !== culture) return false;
      if (domain !== "All" && !(d.domains || []).includes(domain)) return false;
      if (element !== "All" && !(d.elements || []).includes(element)) return false;
      if (!q) return true;
      const hay = [
        d.name,
        d.culture,
        ...(d.domains || []),
        ...(d.elements || []),
        ...(d.symbols || []),
        ...(d.epithets || []),
        d.whyMatters || "",
        ...(d.stories || []),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [data, culture, domain, element, query]);

  // Deck state
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffleMode, setShuffleMode] = useState(false);

  useEffect(() => {
    if (index >= filtered.length) setIndex(0);
  }, [filtered.length, index]);

  const card = filtered[index];

  const next = () => {
    setFlipped(false);
    if (shuffleMode) {
      setIndex(Math.floor(Math.random() * Math.max(filtered.length, 1)));
    } else {
      setIndex((i) => (i + 1) % Math.max(filtered.length, 1));
    }
  };
  const prev = () => {
    setFlipped(false);
    if (shuffleMode) {
      setIndex(Math.floor(Math.random() * Math.max(filtered.length, 1)));
    } else {
      setIndex((i) => (i - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1));
    }
  };
  const flip = () => setFlipped((f) => !f);

  const toggleFavorite = (id: string) => {
    setFavorites((prev: string[]) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // Keyboard controls
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === " " || e.key.toLowerCase() === "f") {
        e.preventDefault();
        flip();
      } else if (e.key.toLowerCase() === "s") {
        setShuffleMode((m) => !m);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [filtered.length, shuffleMode]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-950 text-neutral-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p>Loading deity deck...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Header */}
      <header className="relative border-b border-white/10">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(236,72,153,0.12),transparent_60%)]" />
        <div className="mx-auto max-w-6xl px-6 pt-12 pb-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Deity Study Deck</h1>
              <p className="mt-2 text-white/80 text-sm">
                Flip cards, shuffle, and study. Use ← → to navigate,{" "}
                <span className="font-semibold">Space/F</span> to flip,{" "}
                <span className="font-semibold">S</span> to toggle shuffle.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShuffleMode((s) => !s)}
                className={`rounded-xl px-3 py-2 text-sm border ${
                  shuffleMode
                    ? "bg-white/20 border-white/30"
                    : "bg-white/5 border-white/10 hover:bg-white/10"
                }`}
                title="Shuffle mode"
              >
                {shuffleMode ? "Shuffle: On" : "Shuffle: Off"}
              </button>
              <button
                onClick={() => setLocation("/")}
                className="rounded-xl px-3 py-2 text-sm border bg-white/5 border-white/10 hover:bg-white/10"
              >
                Back to Library
              </button>
            </div>
          </div>

          {/* Search + Filters */}
          <div className="mt-6 grid gap-3 md:grid-cols-4">
            <div className="md:col-span-2">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search names, symbols, stories…"
                className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
                data-testid="input-search"
              />
            </div>
            <FilterSelect label="Culture" value={culture} onChange={setCulture} options={cultures} />
            <FilterSelect label="Domain" value={domain} onChange={setDomain} options={domains} />
            <FilterSelect label="Element" value={element} onChange={setElement} options={elements} />
          </div>
          <div className="mt-3 text-sm text-white/70">
            {filtered.length} card(s) • {filtered.length ? index + 1 : 0}/{filtered.length}
          </div>

          {/* Quick chips */}
          <div className="mt-3 flex flex-wrap gap-2">
            {["Love", "Wisdom", "War", "Magic", "Healing", "Death", "Protection"].map((lbl) => (
              <Pill
                key={lbl}
                label={lbl}
                active={domain === lbl}
                onClick={() => setDomain(domain === lbl ? "All" : lbl)}
              />
            ))}
          </div>
        </div>
      </header>

      {/* Deck */}
      <main className="mx-auto max-w-6xl px-6 py-10">
        {filtered.length === 0 ? (
          <div className="text-center text-white/70">No cards match. Try clearing filters.</div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            <FlipCard
              key={card?.id || index}
              deity={card}
              flipped={flipped}
              onFlip={flip}
              isFavorite={favorites.includes(card?.id)}
              onToggleFavorite={() => toggleFavorite(card?.id)}
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button 
                  onClick={prev} 
                  className="rounded-xl px-4 py-2 border border-white/10 bg-white/5 hover:bg-white/10"
                  data-testid="button-prev"
                >
                  ← Prev
                </button>
                <button 
                  onClick={flip} 
                  className="rounded-xl px-4 py-2 border border-white/10 bg-white/5 hover:bg-white/10"
                  data-testid="button-flip"
                >
                  Flip
                </button>
                <button 
                  onClick={next} 
                  className="rounded-xl px-4 py-2 border border-white/10 bg-white/5 hover:bg-white/10"
                  data-testid="button-next"
                >
                  Next →
                </button>
              </div>
              <div className="text-sm text-white/70">Tip: Space/F = Flip • S = Shuffle • ←/→ = Navigate</div>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-white/10 bg-white/5">
        <div className="mx-auto max-w-6xl px-6 py-6 text-sm text-white/70 flex flex-wrap items-center gap-3 justify-between">
          <div>Jakintza Ruha • Deity Deck Study Mode</div>
          <div className="text-white/50">Same schema as Library. Tie into your router for seamless switching.</div>
        </div>
      </footer>
    </div>
  );
}

function FlipCard({ 
  deity, 
  flipped, 
  onFlip, 
  isFavorite, 
  onToggleFavorite 
}: { 
  deity: any; 
  flipped: boolean; 
  onFlip: () => void; 
  isFavorite: boolean; 
  onToggleFavorite: () => void; 
}) {
  const wrapperRef = useRef(null);

  return (
    <div className="w-full grid place-items-center">
      <div
        className="relative w-full max-w-3xl aspect-[3/4]"
        style={{ perspective: "1400px" }}
      >
        <div
          className="absolute inset-0 transition-transform duration-500"
          style={{
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
          ref={wrapperRef}
          onClick={onFlip}
          role="button"
          aria-label="Flip card"
          data-testid="card-deity"
        >
          {/* FRONT */}
          <div
            className="absolute inset-0 rounded-2xl border border-white/15 bg-gradient-to-b from-white/10 to-white/5 shadow-2xl overflow-hidden"
            style={{ backfaceVisibility: "hidden" }}
          >
            <CardBackdrop />
            <div className="relative h-full flex flex-col">
              <div className="p-4 flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-bold tracking-wide" data-testid="text-deity-name">
                    {deity?.name}
                  </h2>
                  <p className="text-xs text-white/70" data-testid="text-deity-culture">
                    {deity?.culture}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite();
                  }}
                  className={`rounded-full px-2 py-1 text-sm border ${
                    isFavorite
                      ? "border-yellow-300 text-yellow-300"
                      : "border-white/20 text-white/70 hover:text-white"
                  }`}
                  title={isFavorite ? "Unfavorite" : "Favorite"}
                  data-testid="button-favorite"
                >
                  {isFavorite ? "★" : "☆"}
                </button>
              </div>

              {/* Image / sigil placeholder */}
              <div className="mx-6 mt-2 mb-4 grid place-items-center rounded-xl border border-white/10 bg-white/5 h-48">
                {deity?.image ? (
                  <img src={deity.image} alt={deity.name} className="h-full w-full object-cover rounded-xl" />
                ) : (
                  <div className="text-5xl">🜍</div>
                )}
              </div>

              <div className="px-6 space-y-3">
                <div className="flex flex-wrap gap-2">
                  {(deity?.domains || []).slice(0, 4).map((d: string) => (
                    <Badge key={d}>{d}</Badge>
                  ))}
                </div>
                {deity?.elements?.length ? (
                  <div className="flex flex-wrap gap-2">
                    {deity.elements.map((e: string) => (
                      <Badge key={e} className="text-white/85 border-white/10">
                        {e}
                      </Badge>
                    ))}
                  </div>
                ) : null}
                {deity?.symbols?.length ? (
                  <p className="text-sm text-white/80">
                    <span className="text-white/90">Symbols:</span> {deity.symbols.join(", ")}
                  </p>
                ) : null}
              </div>

              <div className="mt-auto p-4 text-center text-sm text-white/70">
                Click card (or press Space/F) to flip
              </div>
            </div>
          </div>

          {/* BACK */}
          <div
            className="absolute inset-0 rounded-2xl border border-white/15 bg-gradient-to-b from-white/10 to-white/5 shadow-2xl overflow-auto"
            style={{
              transform: "rotateY(180deg)",
              backfaceVisibility: "hidden",
            }}
          >
            <CardBackdrop />
            <div className="relative h-full p-5 space-y-4">
              {deity?.epithets?.length ? (
                <Field label="Epithets" value={deity.epithets.join(", ")} />
              ) : null}
              {deity?.domains?.length ? (
                <Field label="Domains" value={deity.domains.join(", ")} />
              ) : null}
              {deity?.elements?.length ? (
                <Field label="Elements" value={deity.elements.join(", ")} />
              ) : null}
              {deity?.symbols?.length ? (
                <Field label="Symbols" value={deity.symbols.join(", ")} />
              ) : null}
              {deity?.offerings?.length ? (
                <Field label="Offerings / Ways to Work" value={deity.offerings.join(", ")} />
              ) : null}
              {deity?.cautions?.length ? (
                <Field label="Cautions / Ethics" value={deity.cautions.join(", ")} />
              ) : null}
              {deity?.stories?.length ? (
                <Field label="Stories / Myth Highlights" value={deity.stories.join(" • ")} />
              ) : null}
              {deity?.whyMatters ? (
                <Field label="Why They Matter in Remembrance" value={deity.whyMatters} />
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CardBackdrop() {
  return (
    <div className="absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(125,211,252,0.12),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(167,139,250,0.12),transparent_60%)]" />
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div>
      <div className="text-xs uppercase tracking-wider text-white/60">{label}</div>
      <div className="mt-0.5 whitespace-pre-line leading-relaxed">{value}</div>
    </div>
  );
}

function FilterSelect({ 
  label, 
  value, 
  onChange, 
  options 
}: { 
  label: string; 
  value: string; 
  onChange: (value: string) => void; 
  options: string[]; 
}) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="text-white/70">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-400"
        data-testid={`select-${label.toLowerCase()}`}
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}