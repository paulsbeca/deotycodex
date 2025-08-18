import { type User, type InsertUser, type Deity, type InsertDeity } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllDeities(): Promise<Deity[]>;
  getDeity(id: string): Promise<Deity | undefined>;
  createDeity(deity: InsertDeity): Promise<Deity>;
  updateDeity(id: string, deity: Partial<InsertDeity>): Promise<Deity | undefined>;
  deleteDeity(id: string): Promise<boolean>;
  searchDeities(query: string): Promise<Deity[]>;
  filterDeities(filters: {
    culture?: string;
    domain?: string;
    element?: string;
  }): Promise<Deity[]>;
  importDeities(deities: InsertDeity[]): Promise<Deity[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private deities: Map<string, Deity>;

  constructor() {
    this.users = new Map();
    this.deities = new Map();
    this.initializeDeities();
  }

  private initializeDeities() {
    const seedDeities = [
      {
        name: "Inanna",
        culture: "Sumerian",
        domains: ["Love", "War", "Sovereignty"],
        elements: ["Aether", "Fire"],
        symbols: ["Eight-pointed star", "Lion", "Reed knot"],
        epithets: ["Queen of Heaven", "Lady of Battle"],
        offerings: ["Flowers", "Song", "Bold action"],
        cautions: ["Approach with respect; balance love and power"],
        stories: ["Descent to the Underworld to face Ereshkigal"],
        whyMatters: "Holds the paradox of tenderness and ferocity; a blueprint for sovereign feminine power.",
      },
      {
        name: "Ra",
        culture: "Egyptian",
        domains: ["Sun", "Creation", "Life-Force"],
        elements: ["Fire", "Aether"],
        symbols: ["Solar disk", "Falcon", "Scarab"],
        epithets: ["Ra-Horakhty"],
        offerings: ["Sunrise prayers", "Light a candle", "Chant"],
        cautions: [],
        stories: ["Nightly journey through Duat and rebirth at dawn"],
        whyMatters: "Embodiment of daily renewal; the will to rise again and again despite darkness.",
      },
      {
        name: "Oshun",
        culture: "Yoruba",
        domains: ["Love", "Rivers", "Fertility"],
        elements: ["Water"],
        symbols: ["Honey", "Mirror", "Yellow/Gold"],
        epithets: ["Queen of Sweet Waters"],
        offerings: ["Honey (untasted)", "Sunflowers", "Dance"],
        cautions: ["Seek cultural guidance for deep work"],
        stories: ["Saved the world with sweetness when force failed"],
        whyMatters: "Reframes sweetness as strength; honors feminine power without apology.",
      },
      {
        name: "Amaterasu",
        culture: "Shinto / Japanese",
        domains: ["Sun", "Order", "Purity"],
        elements: ["Fire", "Aether"],
        symbols: ["Mirror", "Rays of light"],
        epithets: ["Great Heaven-Illuminating Deity"],
        offerings: ["Polish a mirror", "Clean a sacred space", "Offer light"],
        cautions: [],
        stories: ["Exile in the cave; return of the sun"],
        whyMatters: "Teaches the social power of clarity, truth, and the return of light after withdrawal.",
      },
      {
        name: "Quetzalcóatl",
        culture: "Aztec / Mexica",
        domains: ["Wind", "Knowledge", "Dawn"],
        elements: ["Air", "Aether"],
        symbols: ["Feathered serpent", "Venus (morning star)"],
        epithets: [],
        offerings: ["Copal", "Breath rituals", "Create art"],
        cautions: [],
        stories: ["Teacher of agriculture, calendars, sacred arts"],
        whyMatters: "Returns wisdom to its rightful place as a sacred inheritance, not a commodity.",
      },
      {
        name: "Brigid",
        culture: "Celtic",
        domains: ["Healing", "Poetry", "Smithcraft", "Sacred Fire"],
        elements: ["Fire", "Water"],
        symbols: ["Eternal flame", "Wells", "Cauldron"],
        epithets: [],
        offerings: ["Tend a flame", "Bless water", "Compose a poem"],
        cautions: [],
        stories: ["Bridges Pagan and Christian lineages (Saint Brigid)"],
        whyMatters: "Healer-poet-smith: makes the inner fire practical and protective for the community.",
      },
      {
        name: "Odin",
        culture: "Norse",
        domains: ["Wisdom", "Magic", "War", "Poetry"],
        elements: ["Air", "Aether"],
        symbols: ["Ravens", "Spear (Gungnir)", "Yggdrasil"],
        epithets: [],
        offerings: ["Study", "Rune work", "Sacrifice comfort for truth"],
        cautions: [],
        stories: ["Hanged upon Yggdrasil for nine nights to win the runes"],
        whyMatters: "Relentless seeker archetype—pays the price for knowledge others fear to earn.",
      },
      {
        name: "Athena",
        culture: "Greek",
        domains: ["Wisdom", "Strategy", "Protection", "Crafts"],
        elements: ["Air", "Aether"],
        symbols: ["Owl", "Olive", "Aegis"],
        epithets: [],
        offerings: ["Study", "Justice work", "Make something with your hands"],
        cautions: [],
        stories: ["Patron of Athens; mediator of war and law"],
        whyMatters: "Elevates intellect + craft as sacred; encourages strategic courage over brute force.",
      },
      {
        name: "Hades",
        culture: "Greek",
        domains: ["Underworld", "Wealth", "Death"],
        elements: ["Earth", "Aether"],
        symbols: ["Keys", "Cerberus", "Cornucopia"],
        epithets: [],
        offerings: ["Ancestor rites", "Shadow journaling", "Offer coins/seed"],
        cautions: [],
        stories: ["Keeper of the dead; necessary sovereign of below"],
        whyMatters: "Reclaims death from fear; wealth arises from depth, not denial.",
      },
      {
        name: "Thoth",
        culture: "Egyptian",
        domains: ["Writing", "Magic", "Moon", "Wisdom"],
        elements: ["Air", "Aether"],
        symbols: ["Ibis", "Scroll", "Lunar disc"],
        epithets: [],
        offerings: ["Write daily", "Study occult arts", "Moonlit devotion"],
        cautions: [],
        stories: ["Scribe of the gods; patron of hermetic arts"],
        whyMatters: "Honors literacy and magic as twin wings of the same bird—knowledge that liberates.",
      }
    ];

    seedDeities.forEach(deity => {
      const id = randomUUID();
      const deityWithId: Deity = {
        id,
        name: deity.name,
        culture: deity.culture,
        domains: deity.domains,
        elements: deity.elements,
        symbols: deity.symbols,
        epithets: deity.epithets,
        offerings: deity.offerings,
        cautions: deity.cautions,
        stories: deity.stories,
        whyMatters: deity.whyMatters,
        image: null
      };
      this.deities.set(id, deityWithId);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllDeities(): Promise<Deity[]> {
    return Array.from(this.deities.values());
  }

  async getDeity(id: string): Promise<Deity | undefined> {
    return this.deities.get(id);
  }

  async createDeity(deity: InsertDeity): Promise<Deity> {
    const id = randomUUID();
    const newDeity: Deity = { 
      id,
      name: deity.name,
      culture: deity.culture,
      domains: deity.domains || [],
      elements: deity.elements || [],
      symbols: deity.symbols || [],
      epithets: deity.epithets || [],
      offerings: deity.offerings || [],
      cautions: deity.cautions || [],
      stories: deity.stories || [],
      whyMatters: deity.whyMatters || null,
      image: deity.image || null
    };
    this.deities.set(id, newDeity);
    return newDeity;
  }

  async updateDeity(id: string, deity: Partial<InsertDeity>): Promise<Deity | undefined> {
    const existing = this.deities.get(id);
    if (!existing) return undefined;
    
    const updated: Deity = { 
      ...existing,
      name: deity.name ?? existing.name,
      culture: deity.culture ?? existing.culture,
      domains: deity.domains ?? existing.domains,
      elements: deity.elements ?? existing.elements,
      symbols: deity.symbols ?? existing.symbols,
      epithets: deity.epithets ?? existing.epithets,
      offerings: deity.offerings ?? existing.offerings,
      cautions: deity.cautions ?? existing.cautions,
      stories: deity.stories ?? existing.stories,
      whyMatters: deity.whyMatters ?? existing.whyMatters,
      image: deity.image ?? existing.image
    };
    this.deities.set(id, updated);
    return updated;
  }

  async deleteDeity(id: string): Promise<boolean> {
    return this.deities.delete(id);
  }

  async searchDeities(query: string): Promise<Deity[]> {
    const q = query.toLowerCase().trim();
    if (!q) return this.getAllDeities();

    return Array.from(this.deities.values()).filter(deity => {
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
      
      return searchText.includes(q);
    });
  }

  async filterDeities(filters: {
    culture?: string;
    domain?: string;
    element?: string;
  }): Promise<Deity[]> {
    return Array.from(this.deities.values()).filter(deity => {
      if (filters.culture && filters.culture !== "All" && deity.culture !== filters.culture) {
        return false;
      }
      if (filters.domain && filters.domain !== "All" && !deity.domains.includes(filters.domain)) {
        return false;
      }
      if (filters.element && filters.element !== "All" && !deity.elements.includes(filters.element)) {
        return false;
      }
      return true;
    });
  }

  async importDeities(deities: InsertDeity[]): Promise<Deity[]> {
    const imported: Deity[] = [];
    for (const deity of deities) {
      const created = await this.createDeity(deity);
      imported.push(created);
    }
    return imported;
  }
}

export const storage = new MemStorage();
