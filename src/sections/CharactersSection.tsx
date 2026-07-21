import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  characters,
  relations,
  factionMeta,
  type Character,
} from '@/data/characters';

/* ---------- 关系图谱（SVG 视图数据，坐标属视图层，放在组件内） ---------- */

interface GraphNode {
  id: string;
  /** 图上短名 */
  short: string;
  x: number;
  y: number;
  w: number;
  /** 是否双中心大节点 */
  hub?: boolean;
}

const graphNodes: GraphNode[] = [
  { id: 'enzo', short: '恩佐', x: 150, y: 280, w: 96, hub: true },
  { id: 'griffin', short: '格里芬', x: 770, y: 280, w: 108, hub: true },
  { id: 'roco', short: '洛克(玩家)', x: 500, y: 280, w: 110, hub: true },
  { id: 'sherry', short: '雪莉', x: 70, y: 100, w: 64 },
  { id: 'margaret', short: '玛格丽特', x: 84, y: 468, w: 88 },
  { id: 'kulun', short: '库伦', x: 285, y: 70, w: 64 },
  { id: 'blackmen', short: '黑衣人组织', x: 275, y: 505, w: 104 },
  { id: 'kapu', short: '卡普', x: 460, y: 60, w: 64 },
  { id: 'ruru', short: '鲁鲁', x: 412, y: 178, w: 64 },
  { id: 'claricia', short: '可丽希亚', x: 645, y: 75, w: 88 },
  { id: 'felt', short: '菲尔特', x: 835, y: 95, w: 76 },
  { id: 'dimo', short: '迪莫', x: 585, y: 465, w: 64 },
  { id: 'jijiya', short: '急急鸭', x: 425, y: 505, w: 76 },
  { id: 'aolili', short: '奥尔莉', x: 720, y: 470, w: 76 },
];

interface GraphEdge {
  from: string;
  to: string;
  label: string;
  labelX: number;
  labelY: number;
  /** 弧线（恩佐—格里芬 决裂专用） */
  curve?: boolean;
  dashed?: boolean;
  accent?: boolean;
}

const graphEdges: GraphEdge[] = [
  { from: 'enzo', to: 'griffin', label: '养父子 · 师徒决裂', labelX: 460, labelY: 318, curve: true, dashed: true, accent: true },
  { from: 'enzo', to: 'sherry', label: '师生 · 黑化导火索', labelX: 92, labelY: 186 },
  { from: 'enzo', to: 'margaret', label: '挚友 · 误杀', labelX: 100, labelY: 378 },
  { from: 'enzo', to: 'kulun', label: '最忠心的追随者', labelX: 200, labelY: 168 },
  { from: 'enzo', to: 'blackmen', label: '首领 · 意志延伸', labelX: 196, labelY: 396 },
  { from: 'enzo', to: 'kapu', label: '暗黑摄魂术操控', labelX: 300, labelY: 160 },
  { from: 'enzo', to: 'roco', label: '宿敌 · 主线对峙', labelX: 325, labelY: 268 },
  { from: 'griffin', to: 'roco', label: '托付 · 希望', labelX: 638, labelY: 268 },
  { from: 'ruru', to: 'roco', label: '引路人', labelX: 438, labelY: 226 },
  { from: 'roco', to: 'claricia', label: '铁三角 · 试炼导师', labelX: 566, labelY: 172 },
  { from: 'roco', to: 'felt', label: '铁三角 · 挚友', labelX: 672, labelY: 182 },
  { from: 'claricia', to: 'felt', label: '青梅竹马', labelX: 742, labelY: 78 },
  { from: 'roco', to: 'dimo', label: '招牌伙伴', labelX: 548, labelY: 376 },
  { from: 'roco', to: 'jijiya', label: '活的指引', labelX: 430, labelY: 402 },
  { from: 'roco', to: 'aolili', label: '夜限指引', labelX: 618, labelY: 380 },
  { from: 'kapu', to: 'roco', label: '化敌为友', labelX: 484, labelY: 168 },
];

const nodeById = new Map(graphNodes.map((n) => [n.id, n]));
const characterById = new Map(characters.map((c) => [c.id, c]));

const factionNodeFill: Record<Character['faction'], { fill: string; text: string }> = {
  kingdom: { fill: '#2F5D50', text: '#FFFDF6' },
  dark: { fill: '#C0532F', text: '#FFFDF6' },
  spirit: { fill: '#D9A441', text: '#2B2620' },
  neutral: { fill: '#8A9B84', text: '#FFFDF6' },
};

function RelationGraph() {
  return (
    <div className="overflow-x-auto rounded-lg border border-[#2B2620]/15 bg-[#FFFDF6] p-4">
      <svg
        viewBox="0 0 920 560"
        className="mx-auto min-w-[720px] max-w-full"
        role="img"
        aria-label="以恩佐与格里芬为双中心的人物关系图谱"
      >
        {/* 连线层（先画线，节点盖在线端之上） */}
        {graphEdges.map((e) => {
          const a = nodeById.get(e.from)!;
          const b = nodeById.get(e.to)!;
          const stroke = e.accent ? '#C0532F' : '#2B2620';
          const common = {
            fill: 'none' as const,
            stroke,
            strokeOpacity: e.accent ? 0.65 : 0.3,
            strokeWidth: e.accent ? 1.6 : 1.2,
            strokeDasharray: e.dashed ? '6 5' : undefined,
          };
          return e.curve ? (
            <path
              key={`${e.from}-${e.to}`}
              d={`M ${a.x} ${a.y} Q 460 396 ${b.x} ${b.y}`}
              {...common}
            />
          ) : (
            <line
              key={`${e.from}-${e.to}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              {...common}
            />
          );
        })}

        {/* 边标签 */}
        {graphEdges.map((e) => (
          <text
            key={`label-${e.from}-${e.to}`}
            x={e.labelX}
            y={e.labelY}
            textAnchor="middle"
            fontSize={11}
            fill={e.accent ? '#C0532F' : '#6B6355'}
            stroke="#FFFDF6"
            strokeWidth={3}
            style={{ paintOrder: 'stroke' }}
          >
            {e.label}
          </text>
        ))}

        {/* 节点层 */}
        {graphNodes.map((n) => {
          const c = characterById.get(n.id);
          const colors = factionNodeFill[c?.faction ?? 'kingdom'];
          const h = n.hub ? 42 : 34;
          const fontSize = n.hub ? 14 : 12.5;
          return (
            <g key={n.id}>
              <rect
                x={n.x - n.w / 2}
                y={n.y - h / 2}
                width={n.w}
                height={h}
                rx={h / 2}
                fill={colors.fill}
                stroke="#2B2620"
                strokeOpacity={0.25}
                strokeWidth={1}
              />
              <text
                x={n.x}
                y={n.y + fontSize / 2 - 2}
                textAnchor="middle"
                fontSize={fontSize}
                fontWeight={600}
                fill={colors.text}
                fontFamily="'Noto Serif SC', 'STSong', serif"
              >
                {n.short}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-center text-xs text-[#6B6355]">
        实线为羁绊 / 阵营关系，暖红虚线为决裂关系；完整关系说明见下方一览。
      </p>
    </div>
  );
}

/* ---------- 分组关系一览 ---------- */

function RelationList({ group, title }: { group: 'enzo' | 'academy'; title: string }) {
  const items = relations.filter((r) => r.group === group);
  return (
    <div className="rounded-lg border border-[#2B2620]/15 bg-[#FFFDF6] p-5">
      <h4 className="font-serif text-base font-bold text-[#2F5D50]">{title}</h4>
      <Separator className="my-3 bg-[#2B2620]/10" />
      <ul className="space-y-3">
        {items.map((r) => {
          const from = characterById.get(r.from);
          const to = characterById.get(r.to);
          return (
            <li key={r.id} className="text-sm leading-relaxed">
              <span className="font-medium text-[#2B2620]">
                {from?.name} × {to?.name}
              </span>
              <span className="ml-2 text-[#C0532F]">{r.label}</span>
              <span className="mt-0.5 block text-[#6B6355]">{r.detail}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ---------- 板块主体 ---------- */

export default function CharactersSection() {
  const usedFactions = Array.from(new Set(characters.map((c) => c.faction)));

  return (
    <section id="characters" className="border-t border-[#2B2620]/15 py-16">
      {/* 板块标题 */}
      <p className="text-xs font-medium tracking-[0.3em] text-[#6B6355]">
        CHARACTERS · 卡洛西亚群像
      </p>
      <h2
        className="mt-2 text-3xl font-bold text-[#2B2620] md:text-4xl"
        style={{ fontFamily: "'Noto Serif SC', 'STSong', serif" }}
      >
        人物关系图鉴
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#6B6355]">
        卡洛西亚大陆的故事，绕开不开一对反目成仇的养父子：黑巫师之王恩佐与魔法学院院长格里芬。
        从他们出发，牵出师长、挚友、宿敌与伙伴——这里是理解《洛克王国：世界》主线情感内核的入口。
      </p>

      {/* 阵营图例 */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="text-xs text-[#6B6355]">阵营图例</span>
        {usedFactions.map((f) => (
          <Badge key={f} className={factionMeta[f].badgeClass}>
            {factionMeta[f].label}
          </Badge>
        ))}
      </div>

      {/* 角色卡网格 */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {characters.map((c) => (
          <Card
            key={c.id}
            className="border-[#2B2620]/15 bg-[#FFFDF6] shadow-none"
          >
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-2">
                <CardTitle
                  className="text-lg leading-snug text-[#2B2620]"
                  style={{ fontFamily: "'Noto Serif SC', 'STSong', serif" }}
                >
                  {c.name}
                </CardTitle>
                <Badge
                  className={`${factionMeta[c.faction].badgeClass} shrink-0`}
                >
                  {factionMeta[c.faction].label}
                </Badge>
              </div>
              <p className="text-xs text-[#6B6355]">{c.title}</p>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-[#2B2620]">{c.bio}</p>
              <blockquote className="mt-3 border-l-2 border-[#D9A441] pl-3 text-sm leading-relaxed text-[#6B6355]">
                {c.quote}
              </blockquote>
              {c.quoteNote && (
                <p className="mt-1.5 text-xs text-[#6B6355]/80">
                  —— {c.quoteNote}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <Separator className="my-12 bg-[#2B2620]/10" />

      {/* 关系图谱 */}
      <h3
        className="text-2xl font-bold text-[#2B2620]"
        style={{ fontFamily: "'Noto Serif SC', 'STSong', serif" }}
      >
        关系图谱 · 恩佐与格里芬的双中心
      </h3>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6B6355]">
        一侧是恩佐的黑巫师暗线：师生、挚友、追随者与组织；另一侧是学院与王国的光面：
        院长的托付、向导的引领与铁三角的羁绊。玩家（洛克）正站在两个世界的交界处。
      </p>
      <div className="mt-6">
        <RelationGraph />
      </div>

      {/* 分组关系一览 */}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <RelationList group="enzo" title="恩佐暗线 · 黑巫师一侧" />
        <RelationList group="academy" title="学院与玩家 · 王国一侧" />
      </div>
    </section>
  );
}
