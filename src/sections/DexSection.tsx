import { useMemo, useState } from "react";
import { spirits, type Spirit, type SpiritRarity } from "@/data/spirits";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

/* ---------- 稀有度视觉规范（全站统一） ----------
 * 限时 = 暖红 #C0532F / 神兽 = 金色 #D9A441 / 共创 = 松绿 #2F5D50
 * 稀有 = 灰绿 #8A9B84 / 常见 = 墨色细边框
 */
const rarityStyles: Record<
  SpiritRarity,
  { cardBorder: string; corner: string; label: string }
> = {
  常见: {
    cardBorder: "border-[#2B2620]/15",
    corner: "border border-[#2B2620]/25 bg-transparent text-[#6B6355]",
    label: "常见",
  },
  稀有: {
    cardBorder: "border-[#8A9B84]/70",
    corner: "border border-[#8A9B84] bg-[#8A9B84]/15 text-[#2F5D50]",
    label: "稀有",
  },
  限时: {
    cardBorder: "border-[#C0532F]/70",
    corner: "border border-[#C0532F] bg-[#C0532F]/10 text-[#C0532F]",
    label: "限时",
  },
  神兽: {
    cardBorder: "border-[#D9A441]/80",
    corner: "border border-[#D9A441] bg-[#D9A441]/15 text-[#8a6414]",
    label: "神兽",
  },
  共创: {
    cardBorder: "border-[#2F5D50]/70",
    corner: "border border-[#2F5D50] bg-[#2F5D50]/10 text-[#2F5D50]",
    label: "共创",
  },
};

const rarityOrder: ("全部" | SpiritRarity)[] = [
  "全部",
  "常见",
  "稀有",
  "限时",
  "神兽",
  "共创",
];

/* ---------- 区域分组筛选（关键词归并，避免按钮过多） ---------- */
interface RegionFilter {
  label: string;
  match: (s: Spirit) => boolean;
}

const regionFilters: RegionFilter[] = [
  { label: "全部区域", match: () => true },
  {
    label: "新手城镇带",
    match: (s) => /商业街|魔法学院|魔法之家|轻风山|王国城堡/.test(s.region),
  },
  {
    label: "平原 · 湖泊",
    match: (s) => /平原草原带|奥贝斯坦湖|风眠省/.test(s.region),
  },
  {
    label: "枫雪温泉 · 中部",
    match: (s) => /枫雪温泉|天水镇|回田山间|海上浪花/.test(s.region),
  },
  {
    label: "高危区域",
    match: (s) => /维苏威火山口|国王监狱|雷霆禁地|梦兽之森/.test(s.region),
  },
  {
    label: "雪原 · 亚特兰蒂斯",
    match: (s) => /冷月岭|白珞珞村|冰川|亚特兰蒂斯/.test(s.region),
  },
  {
    label: "进化 · 活动 · 待考",
    match: (s) => /进化|超进化|筑梦师|栖息地|待考|血脉/.test(s.region),
  },
];

function dexNo(index: number): string {
  return `No.${String(index + 1).padStart(3, "0")}`;
}

function SpiritCard({ spirit, index }: { spirit: Spirit; index: number }) {
  const style = rarityStyles[spirit.rarity];
  return (
    <Card
      className={`bg-[#FFFDF6] ${style.cardBorder} border shadow-none rounded-md`}
    >
      <CardContent className="p-4">
        {/* 编号 + 稀有度角标 */}
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs tracking-wider text-[#6B6355]">
            {dexNo(index)}
          </span>
          <span
            className={`rounded-sm px-1.5 py-0.5 text-[11px] font-medium leading-none ${style.corner}`}
          >
            {style.label}
          </span>
        </div>

        {/* 名字 + 系别 */}
        <div className="mt-2 flex items-baseline gap-2">
          <h3
            className="text-lg font-bold text-[#2B2620]"
            style={{ fontFamily: "'Noto Serif SC', 'STSong', serif" }}
          >
            {spirit.name}
          </h3>
          <Badge
            variant="outline"
            className="border-[#2B2620]/20 bg-transparent text-[11px] font-normal text-[#6B6355] rounded-sm"
          >
            {spirit.type}系
          </Badge>
        </div>

        <p className="mt-1.5 text-sm leading-relaxed text-[#6B6355]">
          {spirit.desc}
        </p>

        <Separator className="my-3 bg-[#2B2620]/10" />

        {/* 分布 / 条件 / 技巧 */}
        <dl className="space-y-2 text-[13px] leading-relaxed">
          <div className="flex gap-2">
            <dt className="shrink-0 font-medium text-[#2F5D50]">分布</dt>
            <dd className="text-[#2B2620]">{spirit.region}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="shrink-0 font-medium text-[#2F5D50]">条件</dt>
            <dd className="text-[#2B2620]">{spirit.condition}</dd>
          </div>
          <div className="flex gap-2 border-l-2 border-[#D9A441] pl-2">
            <dt className="shrink-0 font-medium text-[#2F5D50]">技巧</dt>
            <dd className="text-[#2B2620]">{spirit.tip}</dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}

export default function DexSection() {
  const [query, setQuery] = useState("");
  const [rarity, setRarity] = useState<"全部" | SpiritRarity>("全部");
  const [regionIdx, setRegionIdx] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim();
    return spirits
      .map((s, i) => ({ spirit: s, index: i }))
      .filter(({ spirit }) => {
        if (q && !spirit.name.includes(q)) return false;
        if (rarity !== "全部" && spirit.rarity !== rarity) return false;
        if (!regionFilters[regionIdx].match(spirit)) return false;
        return true;
      });
  }, [query, rarity, regionIdx]);

  const counts = useMemo(() => {
    const c: Record<SpiritRarity, number> = {
      常见: 0,
      稀有: 0,
      限时: 0,
      神兽: 0,
      共创: 0,
    };
    spirits.forEach((s) => {
      c[s.rarity] += 1;
    });
    return c;
  }, []);

  return (
    <section id="dex" className="border-t border-[#2B2620]/15 py-16">
      <div className="mx-auto max-w-6xl">
        {/* 板块标题 */}
        <header className="mb-8">
          <p className="text-xs font-medium tracking-[0.3em] text-[#6B6355]">
            ROCPEDEX · 卡洛西亚精灵图鉴
          </p>
          <h2
            className="mt-2 text-3xl font-bold text-[#2B2620] md:text-4xl"
            style={{ fontFamily: "'Noto Serif SC', 'STSong', serif" }}
          >
            精灵图鉴
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#6B6355]">
            收录 {spirits.length} 只精灵的分布区域、出现条件与捕捉技巧。资料来自官方公告与社区攻略（约
            S2 赛季口径），随版本可能变动；标注「待考」的条目建议以游戏内实测为准。
          </p>
          {/* 稀有度图例 */}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#6B6355]">
            <span className="font-medium text-[#2B2620]">稀有度图例</span>
            {(Object.keys(rarityStyles) as SpiritRarity[]).map((r) => (
              <span key={r} className="inline-flex items-center gap-1.5">
                <span
                  className={`inline-block h-2.5 w-2.5 rounded-[2px] ${
                    r === "常见"
                      ? "border border-[#2B2620]/40"
                      : r === "稀有"
                        ? "bg-[#8A9B84]"
                        : r === "限时"
                          ? "bg-[#C0532F]"
                          : r === "神兽"
                            ? "bg-[#D9A441]"
                            : "bg-[#2F5D50]"
                  }`}
                />
                {r} × {counts[r]}
              </span>
            ))}
          </div>
        </header>

        {/* 搜索 + 筛选 */}
        <div className="mb-6 space-y-4">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="按名字搜索，如：迪莫 / 独角兽 / 恶魔狼"
            className="max-w-md border-[#2B2620]/20 bg-[#FFFDF6] text-[#2B2620] placeholder:text-[#6B6355]/60 focus-visible:ring-[#2F5D50]"
          />

          <div>
            <p className="mb-2 text-xs font-medium text-[#6B6355]">按稀有度</p>
            <div className="flex flex-wrap gap-2">
              {rarityOrder.map((r) => (
                <button
                  key={r}
                  onClick={() => setRarity(r)}
                  className={`rounded-sm border px-3 py-1 text-xs transition-colors ${
                    rarity === r
                      ? "border-[#2F5D50] bg-[#2F5D50] text-[#FFFDF6]"
                      : "border-[#2B2620]/20 bg-[#FFFDF6] text-[#2B2620] hover:border-[#2F5D50]/50"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-medium text-[#6B6355]">按区域</p>
            <div className="flex flex-wrap gap-2">
              {regionFilters.map((f, i) => (
                <button
                  key={f.label}
                  onClick={() => setRegionIdx(i)}
                  className={`rounded-sm border px-3 py-1 text-xs transition-colors ${
                    regionIdx === i
                      ? "border-[#2F5D50] bg-[#2F5D50] text-[#FFFDF6]"
                      : "border-[#2B2620]/20 bg-[#FFFDF6] text-[#2B2620] hover:border-[#2F5D50]/50"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 结果计数 */}
        <p className="mb-4 text-xs text-[#6B6355]">
          当前显示{" "}
          <span className="font-bold text-[#C0532F]">{filtered.length}</span> /{" "}
          {spirits.length} 条图鉴
        </p>

        {/* 卡片网格 */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(({ spirit, index }) => (
              <SpiritCard key={spirit.name} spirit={spirit} index={index} />
            ))}
          </div>
        ) : (
          <div className="rounded-md border border-[#2B2620]/15 bg-[#FFFDF6] p-10 text-center">
            <p className="text-sm text-[#6B6355]">
              没有找到符合条件的精灵。试试换个名字，或放宽筛选条件。
            </p>
          </div>
        )}

        {/* 底部说明 */}
        <p className="mt-8 border-t border-[#2B2620]/10 pt-4 text-xs leading-relaxed text-[#6B6355]">
          图鉴编号为本站整理顺序，非游戏内编号。限时精灵（每日 / 每周固定窗口）错过需等待下一周期；共创精灵来自「洛克筑梦师」活动，
          一般为限时获取，复刻时间请关注官方公告。
        </p>
      </div>
    </section>
  );
}
