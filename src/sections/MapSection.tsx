import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { difficultyBands, interactionPoints, layoutRule } from "@/data/regions";

/** 难度带序号对应的点缀色（由南到北逐渐加重） */
const bandAccent: Record<string, string> = {
  "starter-towns": "#8A9B84",
  plains: "#8A9B84",
  midlands: "#2F5D50",
  desert: "#D9A441",
  "danger-zone": "#C0532F",
  snowfield: "#C0532F",
  hidden: "#2F5D50",
};

export default function MapSection() {
  return (
    <section id="map" className="border-t border-[#2B2620]/15 py-16">
      {/* 板块标题 */}
      <header className="mb-10 md:mb-14">
        <p className="text-xs font-medium tracking-[0.3em] text-[#6B6355]">
          卡洛西亚大陆 · 图鉴档案馆
        </p>
        <h2
          className="mt-2 text-3xl font-bold text-[#2B2620] md:text-4xl"
          style={{ fontFamily: "'Noto Serif SC', 'STSong', serif" }}
        >
          大陆地理 · 七条难度带
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-[#6B6355]">
          卡洛西亚大陆由南到北自然形成七条难度带：从最南端 10
          级起步的新手城镇，到最北端 BOSS 约 80
          级的冰封雪原。每条难度带标注了等级范围、代表精灵、资源产出与探索要点，
          点开任意一条即可查看完整档案。
        </p>
      </header>

      {/* 难度带分级展示（纵向 Accordion） */}
      <div className="overflow-hidden rounded-md border border-[#2B2620]/15 bg-[#FFFDF6]">
        <Accordion type="single" collapsible className="w-full">
          {difficultyBands.map((band) => {
            const accent = bandAccent[band.id] ?? "#2F5D50";
            return (
              <AccordionItem
                key={band.id}
                value={band.id}
                className="border-b border-[#2B2620]/15 last:border-b-0"
              >
                <AccordionTrigger className="px-5 py-5 hover:bg-[#2F5D50]/5 hover:no-underline md:px-8 md:py-6 [&>svg]:text-[#6B6355]">
                  <div className="flex w-full items-center gap-4 text-left md:gap-8">
                    {/* 大号等级数字 */}
                    <div className="flex w-24 shrink-0 flex-col items-start md:w-36">
                      <span
                        className="text-3xl font-bold leading-none md:text-5xl"
                        style={{
                          color: accent,
                          fontFamily: "'Noto Serif SC', 'STSong', serif",
                        }}
                      >
                        {band.levelDisplay}
                      </span>
                      <span className="mt-1 text-xs text-[#6B6355] md:text-sm">
                        {/\d/.test(band.levelDisplay) ? "级" : "等级"}
                      </span>
                    </div>

                    <Separator
                      orientation="vertical"
                      className="hidden h-12 bg-[#2B2620]/15 md:block"
                    />

                    {/* 名称与概述 */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="text-lg font-bold text-[#2B2620] md:text-xl"
                          style={{
                            fontFamily: "'Noto Serif SC', 'STSong', serif",
                          }}
                        >
                          {band.name}
                        </span>
                        <Badge
                          variant="outline"
                          className="border-[#2B2620]/25 text-xs font-normal text-[#6B6355]"
                        >
                          {band.position}
                        </Badge>
                        <Badge
                          variant="outline"
                          className="border-[#2B2620]/25 text-xs font-normal"
                          style={{ color: accent }}
                        >
                          {band.levelNote}
                        </Badge>
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#6B6355]">
                        {band.summary}
                      </p>
                    </div>
                  </div>
                </AccordionTrigger>

                <AccordionContent className="px-5 pb-6 md:px-8">
                  <div
                    className="border-l-2 pl-5 md:pl-6"
                    style={{ borderColor: accent }}
                  >
                    {/* 完整概述 */}
                    <p className="leading-relaxed text-[#2B2620]">
                      {band.summary}
                    </p>

                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                      {/* 代表地点 */}
                      <div>
                        <h4 className="text-sm font-bold tracking-wider text-[#2F5D50]">
                          代表地点
                        </h4>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {band.locations.map((loc) => (
                            <Badge
                              key={loc}
                              variant="secondary"
                              className="bg-[#2F5D50]/10 font-normal text-[#2B2620]"
                            >
                              {loc}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* 资源产出 */}
                      <div>
                        <h4 className="text-sm font-bold tracking-wider text-[#D9A441]">
                          资源产出
                        </h4>
                        <ul className="mt-2 space-y-1 text-sm leading-relaxed text-[#6B6355]">
                          {band.resources.map((res) => (
                            <li key={res} className="flex gap-2">
                              <span className="text-[#D9A441]">·</span>
                              <span>{res}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* 代表精灵 */}
                    <div className="mt-6">
                      <h4 className="text-sm font-bold tracking-wider text-[#C0532F]">
                        代表精灵
                      </h4>
                      <ul className="mt-2 space-y-2">
                        {band.sprites.map((sprite) => (
                          <li
                            key={sprite.name}
                            className="flex flex-col gap-0.5 text-sm md:flex-row md:gap-3"
                          >
                            <span className="shrink-0 font-medium text-[#2B2620]">
                              {sprite.name}
                            </span>
                            <span className="text-[#6B6355]">{sprite.note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* 探索要点 */}
                    <div className="mt-6">
                      <h4 className="text-sm font-bold tracking-wider text-[#2F5D50]">
                        探索要点
                      </h4>
                      <ol className="mt-2 space-y-2">
                        {band.tips.map((tip, tipIndex) => (
                          <li
                            key={tip}
                            className="flex gap-3 text-sm leading-relaxed text-[#6B6355]"
                          >
                            <span
                              className="shrink-0 font-bold"
                              style={{
                                color: accent,
                                fontFamily:
                                  "'Noto Serif SC', 'STSong', serif",
                              }}
                            >
                              {String(tipIndex + 1).padStart(2, "0")}
                            </span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>

      {/* 空间布局规律 */}
      <div className="mt-6 rounded-md border border-[#2B2620]/15 bg-[#2F5D50]/5 px-5 py-5 md:px-8">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-6">
          <div className="shrink-0">
            <span className="text-sm font-bold tracking-wider text-[#2F5D50]">
              {layoutRule.title}
            </span>
            <p
              className="mt-1 text-lg font-bold text-[#2B2620]"
              style={{ fontFamily: "'Noto Serif SC', 'STSong', serif" }}
            >
              {layoutRule.rule}
            </p>
          </div>
          <Separator
            orientation="vertical"
            className="hidden h-10 bg-[#2B2620]/15 md:block"
          />
          <p className="text-sm leading-relaxed text-[#6B6355]">
            {layoutRule.note}
          </p>
        </div>
      </div>

      {/* 交互点术语卡 */}
      <div className="mt-14 md:mt-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h3
              className="text-2xl font-bold text-[#2B2620] md:text-3xl"
              style={{ fontFamily: "'Noto Serif SC', 'STSong', serif" }}
            >
              交互点图鉴
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6B6355]">
              跑图时会反复遇到的八类交互设施。官方对隐藏内容「不给追踪、只给环境线索」，
              认得这些机关，才不会与奖励擦肩而过。
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {interactionPoints.map((point) => (
            <article
              key={point.id}
              className="flex flex-col rounded-md border border-[#2B2620]/15 bg-[#FFFDF6] p-5"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#2B2620]/15 bg-[#F7F1E3] text-lg text-[#2F5D50]"
                >
                  {point.symbol}
                </span>
                <div>
                  <h4
                    className="font-bold leading-tight text-[#2B2620]"
                    style={{
                      fontFamily: "'Noto Serif SC', 'STSong', serif",
                    }}
                  >
                    {point.name}
                  </h4>
                  <span className="text-xs text-[#6B6355]">
                    {point.category}
                  </span>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#6B6355]">
                {point.description}
              </p>

              <Separator className="my-3 bg-[#2B2620]/10" />

              <ul className="space-y-1.5">
                {point.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex gap-2 text-xs leading-relaxed text-[#6B6355]"
                  >
                    <span className="shrink-0 text-[#D9A441]">◆</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-[#6B6355]">
          注：等级与刷新窗口整理自社区攻略口径，随赛季版本可能变动，以游戏内实测为准；部分隐藏点位仍需考据补充。
        </p>
      </div>
    </section>
  );
}
