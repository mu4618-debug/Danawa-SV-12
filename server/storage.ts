import { type User, type InsertUser, type RadarEntry, type NationType, type MonthOption } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getRadarData(month: string, nation: NationType): Promise<RadarEntry[]>;
  getAvailableMonths(): Promise<MonthOption[]>;
}

function generateSampleData(): Map<string, RadarEntry[]> {
  const data = new Map<string, RadarEntry[]>();
  
  const domesticBrands = [
    { brand: "현대", models: ["그랜저", "아반떼", "투싼", "싼타페", "캐스퍼", "아이오닉 5", "팰리세이드", "쏘나타", "코나", "스타리아"] },
    { brand: "기아", models: ["쏘렌토", "K5", "카니발", "셀토스", "스포티지", "K8", "EV6", "레이", "모닝", "EV9"] },
    { brand: "제네시스", models: ["G80", "GV70", "GV80", "G70", "GV60"] },
    { brand: "쌍용", models: ["토레스", "티볼리", "코란도"] },
    { brand: "르노코리아", models: ["QM6", "XM3", "마스터"] },
  ];

  const importBrands = [
    { brand: "벤츠", models: ["E클래스", "S클래스", "GLC", "GLE", "C클래스", "A클래스", "EQS"] },
    { brand: "BMW", models: ["5시리즈", "3시리즈", "X5", "X3", "7시리즈", "iX", "i4"] },
    { brand: "아우디", models: ["A6", "Q5", "A4", "Q7", "e-트론 GT"] },
    { brand: "테슬라", models: ["모델 Y", "모델 3", "모델 X", "모델 S"] },
    { brand: "볼보", models: ["XC60", "XC90", "S90", "XC40"] },
    { brand: "포르쉐", models: ["카이엔", "마칸", "타이칸", "911"] },
    { brand: "렉서스", models: ["ES", "RX", "NX", "LS"] },
  ];

  const months = [
    "2025-12-00", "2025-11-00", "2025-10-00", "2025-09-00", "2025-08-00",
    "2025-07-00", "2025-06-00", "2025-05-00", "2025-04-00", "2025-03-00",
    "2025-02-00", "2025-01-00"
  ];

  for (const month of months) {
    const domesticEntries: RadarEntry[] = [];
    const importEntries: RadarEntry[] = [];

    let domesticRank = 1;
    for (const brandInfo of domesticBrands) {
      for (const model of brandInfo.models) {
        const sales = Math.floor(Math.random() * 12000) + 500;
        const prevSales = Math.random() > 0.08 ? Math.floor(Math.random() * 10000) + 300 : 0;
        const momAbs = sales - prevSales;
        const momPct = prevSales > 0 ? ((momAbs / prevSales) * 100) : (sales > 0 ? 100 : 0);
        const prevRank = prevSales > 0 ? Math.floor(Math.random() * 50) + 1 : null;
        const rankChange = prevRank ? prevRank - domesticRank : 0;
        
        const score = calculateScore(momAbs, momPct, rankChange, sales);

        domesticEntries.push({
          id: randomUUID(),
          month,
          nation: "domestic",
          rank: domesticRank,
          prevRank,
          modelName: model,
          brand: brandInfo.brand,
          sales,
          prevSales,
          momAbs,
          momPct: Math.min(momPct, 500),
          rankChange,
          score,
          danawaUrl: `https://auto.danawa.com/auto/?Month=${month}&Nation=domestic&Tab=Model&Work=record`,
        });
        domesticRank++;
      }
    }

    let importRank = 1;
    for (const brandInfo of importBrands) {
      for (const model of brandInfo.models) {
        const sales = Math.floor(Math.random() * 4000) + 100;
        const prevSales = Math.random() > 0.1 ? Math.floor(Math.random() * 3500) + 50 : 0;
        const momAbs = sales - prevSales;
        const momPct = prevSales > 0 ? ((momAbs / prevSales) * 100) : (sales > 0 ? 100 : 0);
        const prevRank = prevSales > 0 ? Math.floor(Math.random() * 40) + 1 : null;
        const rankChange = prevRank ? prevRank - importRank : 0;
        
        const score = calculateScore(momAbs, momPct, rankChange, sales);

        importEntries.push({
          id: randomUUID(),
          month,
          nation: "import",
          rank: importRank,
          prevRank,
          modelName: model,
          brand: brandInfo.brand,
          sales,
          prevSales,
          momAbs,
          momPct: Math.min(momPct, 500),
          rankChange,
          score,
          danawaUrl: `https://auto.danawa.com/auto/?Month=${month}&Nation=export&Tab=Model&Work=record`,
        });
        importRank++;
      }
    }

    domesticEntries.sort((a, b) => b.score - a.score);
    importEntries.sort((a, b) => b.score - a.score);

    data.set(`${month}-domestic`, domesticEntries);
    data.set(`${month}-import`, importEntries);
  }

  return data;
}

function calculateScore(momAbs: number, momPct: number, rankChange: number, sales: number): number {
  if (sales < 100 || momAbs <= 0) return -1000;
  
  const cappedMomPct = Math.min(momPct, 500);
  
  const absScore = Math.log1p(Math.max(momAbs, 0)) * 10;
  const pctScore = cappedMomPct * 0.5;
  const rankScore = rankChange * 2;
  
  return 0.55 * absScore + 0.35 * pctScore + 0.10 * rankScore;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private radarData: Map<string, RadarEntry[]>;

  constructor() {
    this.users = new Map();
    this.radarData = generateSampleData();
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

  async getRadarData(month: string, nation: NationType): Promise<RadarEntry[]> {
    const key = `${month}-${nation}`;
    return this.radarData.get(key) || [];
  }

  async getAvailableMonths(): Promise<MonthOption[]> {
    const months = [
      { value: "2025-12-00", label: "2025년 12월" },
      { value: "2025-11-00", label: "2025년 11월" },
      { value: "2025-10-00", label: "2025년 10월" },
      { value: "2025-09-00", label: "2025년 9월" },
      { value: "2025-08-00", label: "2025년 8월" },
      { value: "2025-07-00", label: "2025년 7월" },
      { value: "2025-06-00", label: "2025년 6월" },
      { value: "2025-05-00", label: "2025년 5월" },
      { value: "2025-04-00", label: "2025년 4월" },
      { value: "2025-03-00", label: "2025년 3월" },
      { value: "2025-02-00", label: "2025년 2월" },
      { value: "2025-01-00", label: "2025년 1월" },
    ];
    return months;
  }
}

export const storage = new MemStorage();
