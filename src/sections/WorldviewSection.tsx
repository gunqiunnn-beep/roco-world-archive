import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  chapters,
  coreConflicts,
  loreEntries,
  worldviewIntro,
} from '@/data/worldview';

export default function WorldviewSection() {
  return (
    <section id="worldview" className="py-16">
      <div className="mx-auto max-w-5xl">
        {/* 板块标题 */}
        <div className="mb-10">
          <p className="text-xs font-medium tracking-[0.3em] text-[#6B6355]">
            WORLDVIEW · 世界观
          </p>
          <h2 className="font-serif mt-2 text-3xl font-bold text-[#2B2620] md:text-4xl">
            卡洛西亚大陆编年史
          </h2>
        </div>

        {/* 引言式总述 */}
        <p className="font-serif text-lg leading-loose text-[#2B2620] md:text-xl md:leading-loose">
          {worldviewIntro}
        </p>

        {/* 核心冲突 */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {coreConflicts.map((conflict) => (
            <Card
              key={conflict.title}
              className="border-[#2B2620]/15 bg-[#FFFDF6] shadow-none"
            >
              <CardHeader className="pb-2">
                <CardTitle className="font-serif text-base font-bold text-[#C0532F]">
                  {conflict.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-[#6B6355]">
                  {conflict.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Separator className="my-14 bg-[#2B2620]/15" />

        {/* 主线七章时间线 */}
        <div className="mb-8">
          <h3 className="font-serif text-2xl font-bold text-[#2B2620]">
            主线七章
          </h3>
          <p className="mt-2 text-sm text-[#6B6355]">
            公测口径的主线脉络：从见习启程到终焉决战，一路净化黑化、唤醒守护。
          </p>
        </div>

        <div className="relative border-l-2 border-[#2F5D50]/30 pl-8">
          {chapters.map((chapter) => (
            <div key={chapter.index} className="relative pb-10 last:pb-0">
              {/* 时间节点圆点 */}
              <span className="absolute -left-[41px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#2F5D50] bg-[#F7F1E3]">
                <span className="h-2 w-2 rounded-full bg-[#D9A441]" />
              </span>

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-serif text-sm font-bold tracking-wider text-[#D9A441]">
                  第{['一', '二', '三', '四', '五', '六', '七'][chapter.index - 1]}章
                </span>
                <h4 className="font-serif text-lg font-bold text-[#2B2620]">
                  {chapter.title}
                </h4>
                <Badge
                  variant="outline"
                  className="border-[#8A9B84]/50 bg-transparent text-xs text-[#8A9B84]"
                >
                  {chapter.stage}
                </Badge>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-[#2B2620]">
                {chapter.summary}
              </p>
              <p className="mt-2 border-l-2 border-[#D9A441]/50 pl-3 text-xs leading-relaxed text-[#6B6355]">
                关键解锁：{chapter.unlock}
              </p>
            </div>
          ))}
        </div>

        <Separator className="my-14 bg-[#2B2620]/15" />

        {/* 关键设定词条 */}
        <div className="mb-8">
          <h3 className="font-serif text-2xl font-bold text-[#2B2620]">
            关键设定词条
          </h3>
          <p className="mt-2 text-sm text-[#6B6355]">
            理解卡洛西亚不可不知的八个名词——枢纽、精灵、暗线与系统。
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {loreEntries.map((entry) => (
            <Card
              key={entry.title}
              className="border-[#2B2620]/15 bg-[#FFFDF6] shadow-none"
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="font-serif text-base font-bold text-[#2F5D50]">
                    {entry.title}
                  </CardTitle>
                  <Badge
                    variant="outline"
                    className="shrink-0 border-[#D9A441]/60 bg-transparent text-xs text-[#D9A441]"
                  >
                    {entry.tag}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-[#2B2620]">
                  {entry.description}
                </p>
                {entry.note && (
                  <p className="mt-3 border-t border-[#2B2620]/10 pt-2 text-xs leading-relaxed text-[#8A9B84]">
                    注：{entry.note}
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
