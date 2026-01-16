import type { Handler } from "@netlify/functions";

type NationType = "domestic" | "import";

interface RadarEntry {
  id: string;
  month: string;
  nation: NationType;
  rank: number;
  prevRank: number | null;
  modelName: string;
  brand: string;
  sales: number;
  prevSales: number;
  momAbs: number;
  momPct: number;
  rankChange: number;
  score: number;
  danawaUrl: string;
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

function calculateScore(momAbs: number, momPct: number, rankChange: number, sales: number): number {
  if (sales < 100 || momAbs <= 0) return -1000;
  
  const cappedMomPct = Math.min(momPct, 500);
  
  const absScore = Math.log1p(Math.max(momAbs, 0)) * 10;
  const pctScore = cappedMomPct * 0.5;
  const rankScore = rankChange * 2;
  
  return 0.55 * absScore + 0.35 * pctScore + 0.10 * rankScore;
}

function seededRandom(seed: number): () => number {
  return function() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

function generateData(month: string, nation: NationType): RadarEntry[] {
  const seedValue = month.split("-").map(Number).reduce((a, b) => a + b, 0) + (nation === "domestic" ? 1000 : 2000);
  const random = seededRandom(seedValue);
  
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

  const brands = nation === "domestic" ? domesticBrands : importBrands;
  const entries: RadarEntry[] = [];
  let rank = 1;

  const baseMultiplier = nation === "domestic" ? 1 : 0.35;

  for (const brandInfo of brands) {
    for (const model of brandInfo.models) {
      const sales = Math.floor(random() * 12000 * baseMultiplier) + 500;
      const prevSales = random() > 0.08 ? Math.floor(random() * 10000 * baseMultiplier) + 300 : 0;
      const momAbs = sales - prevSales;
      const momPct = prevSales > 0 ? ((momAbs / prevSales) * 100) : (sales > 0 ? 100 : 0);
      const prevRank = prevSales > 0 ? Math.floor(random() * 50) + 1 : null;
      const rankChange = prevRank ? prevRank - rank : 0;
      
      const score = calculateScore(momAbs, momPct, rankChange, sales);

      entries.push({
        id: generateId(),
        month,
        nation,
        rank,
        prevRank,
        modelName: model,
        brand: brandInfo.brand,
        sales,
        prevSales,
        momAbs,
        momPct: Math.min(momPct, 500),
        rankChange,
        score,
        danawaUrl: `https://auto.danawa.com/auto/?Month=${month}&Nation=${nation === "domestic" ? "domestic" : "export"}&Tab=Model&Work=record`,
      });
      rank++;
    }
  }

  entries.sort((a, b) => b.score - a.score);
  return entries;
}

const handler: Handler = async (event) => {
  const month = event.queryStringParameters?.month;
  const nation = event.queryStringParameters?.nation as NationType;

  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  };

  if (!month || !nation) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: "Missing required parameters: month and nation" }),
    };
  }

  if (!/^\d{4}-\d{2}-00$/.test(month)) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: "Month must be in YYYY-MM-00 format" }),
    };
  }

  if (nation !== "domestic" && nation !== "import") {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: "Invalid nation parameter. Must be 'domestic' or 'import'" }),
    };
  }

  const data = generateData(month, nation);

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify(data),
  };
};

export { handler };
