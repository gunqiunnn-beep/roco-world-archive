import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  contestFacts,
  designDimensions,
  questVerbs,
  unlockPatterns,
  rewardPool,
  rewardPrinciples,
} from "@/data/quest";

const serif = { fontFamily: "'Noto Serif SC', 'STSong', serif" };

export default function QuestSection() {
  return (
    <section id="quest" className="border-t border-[#2B2620]/15 py-16">
      <div className="mx-auto max-w-6xl">
        {/* 板块标题 */}
        <div className="mb-10">
          <p className="mb-2 text-xs font-medium tracking-[0.3em] text-[#6B6355]">
            QUEST SYSTEM · 设计师工作台
          </p>
          <h2
            style={serif}
            className="text-3xl font-bold text-[#2B2620] md:text-4xl"
          >
            任务系统：六维度设计框架
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#6B6355] md:text-base">
            把《洛克王国：世界》已验证的任务设计方法论拆解为情境、规则、流程、空间、反馈、界面六个维度，
            配上动词库、解锁范式与奖励池三张速查表——投稿前对照一遍，即为一份可实装的任务设计方案。
          </p>
        </div>

        {/* 1) 比赛信息条 */}
        <div className="border-y-2 border-[#2B2620]/60 bg-[#FFFDF6]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-[#2B2620]/15 px-5 py-3">
            <span style={serif} className="text-sm font-bold text-[#2F5D50]">
              比赛信息
            </span>
            <Badge className="rounded-none border border-[#D9A441] bg-transparent text-[#2B2620] hover:bg-transparent">
              2026 腾讯游戏创作大赛
            </Badge>
            <Badge className="rounded-none border border-[#2F5D50] bg-transparent text-[#2F5D50] hover:bg-transparent">
              共创赛区
            </Badge>
            <Badge className="rounded-none border border-[#C0532F] bg-transparent text-[#C0532F] hover:bg-transparent">
              优秀任务设计奖 × 3
            </Badge>
          </div>
          <dl className="grid grid-cols-1 gap-x-8 px-5 py-4 sm:grid-cols-2 lg:grid-cols-3">
            {contestFacts.map((fact) => (
              <div
                key={fact.label}
                className="flex gap-3 border-b border-[#2B2620]/10 py-2 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0 lg:[&:nth-last-child(3)]:border-b-0"
              >
                <dt className="shrink-0 text-xs font-semibold leading-5 text-[#8A9B84]">
                  {fact.label}
                </dt>
                <dd className="text-xs leading-5 text-[#2B2620]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* 2) 六维度设计框架 · 3x2 卡片阵（视觉核心） */}
        <div className="mt-14">
          <div className="mb-6 flex items-end justify-between">
            <h3 style={serif} className="text-2xl font-bold text-[#2B2620]">
              六维度设计框架
            </h3>
            <span className="hidden text-xs text-[#6B6355] md:block">
              每个任务都要回答的六个问题
            </span>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {designDimensions.map((dim, index) => (
              <article
                key={dim.id}
                className="flex flex-col border border-[#2B2620]/15 bg-[#FFFDF6] p-5"
              >
                <div className="flex items-baseline justify-between">
                  <div className="flex items-baseline gap-2">
                    <span
                      style={serif}
                      className="text-2xl font-bold text-[#D9A441]"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h4 style={serif} className="text-xl font-bold text-[#2B2620]">
                      {dim.name}
                    </h4>
                  </div>
                  <span className="border border-[#2F5D50]/40 px-2 py-0.5 text-xs font-semibold text-[#2F5D50]">
                    {dim.question}
                  </span>
                </div>
                <p className="mt-1 text-xs tracking-wide text-[#8A9B84]">{dim.focus}</p>
                <p className="mt-3 border-l-2 border-[#D9A441] pl-3 text-sm leading-relaxed text-[#2B2620]">
                  {dim.definition}
                </p>
                <Separator className="my-4 bg-[#2B2620]/10" />
                <ul className="flex flex-col gap-2.5">
                  {dim.points.map((point, i) => (
                    <li key={i} className="flex gap-2 text-xs leading-relaxed text-[#6B6355]">
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#2F5D50]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* 3) 前置解锁四范式 */}
        <div className="mt-14">
          <div className="mb-6 flex items-end justify-between">
            <h3 style={serif} className="text-2xl font-bold text-[#2B2620]">
              前置解锁四范式
            </h3>
            <span className="hidden text-xs text-[#6B6355] md:block">
              官方验证过的四种门槛写法，按成本与节奏取用
            </span>
          </div>
          <div className="grid grid-cols-1 border border-[#2B2620]/15 bg-[#FFFDF6] sm:grid-cols-2 lg:grid-cols-4">
            {unlockPatterns.map((pattern) => (
              <div
                key={pattern.name}
                className="border-[#2B2620]/15 p-5 [&:not(:last-child)]:border-b sm:[&:nth-child(odd)]:border-r sm:[&:nth-child(-n+2)]:border-b lg:[&:not(:last-child)]:border-r lg:[&:not(:last-child)]:border-b-0"
              >
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 bg-[#C0532F]" />
                  <h4 style={serif} className="text-lg font-bold text-[#2B2620]">
                    {pattern.name}
                  </h4>
                </div>
                <p className="mt-1 text-xs text-[#8A9B84]">{pattern.rule}</p>
                <ul className="mt-3 flex flex-col gap-2">
                  {pattern.examples.map((example, i) => (
                    <li key={i} className="flex gap-2 text-xs leading-relaxed text-[#6B6355]">
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#D9A441]" />
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 4) + 5) 动词库 & 奖励池 · 紧凑表格 */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* 任务动词库 */}
          <div>
            <div className="mb-4 flex items-end justify-between">
              <h3 style={serif} className="text-2xl font-bold text-[#2B2620]">
                任务动词库
              </h3>
              <span className="hidden text-xs text-[#6B6355] md:block">
                游戏内已验证的十类目标
              </span>
            </div>
            <table className="w-full border-collapse border border-[#2B2620]/20 bg-[#FFFDF6] text-left">
              <thead>
                <tr className="border-b-2 border-[#2B2620]/40">
                  <th
                    style={serif}
                    className="w-28 px-4 py-2.5 text-sm font-bold text-[#2F5D50]"
                  >
                    动词
                  </th>
                  <th
                    style={serif}
                    className="px-4 py-2.5 text-sm font-bold text-[#2F5D50]"
                  >
                    游戏内实例
                  </th>
                </tr>
              </thead>
              <tbody>
                {questVerbs.map((row) => (
                  <tr
                    key={row.verb}
                    className="border-b border-[#2B2620]/10 last:border-b-0"
                  >
                    <td className="px-4 py-2.5 align-top text-sm font-semibold text-[#2B2620]">
                      {row.verb}
                    </td>
                    <td className="px-4 py-2.5 align-top text-xs leading-relaxed text-[#6B6355]">
                      {row.instance}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-xs leading-relaxed text-[#8A9B84]">
              取用建议：一个任务只用 1–2 个核心动词，再叠加 1 个约束条件（时间 / 天气 / 等级 / 属性）。
            </p>
          </div>

          {/* 奖励池速查 */}
          <div>
            <div className="mb-4 flex items-end justify-between">
              <h3 style={serif} className="text-2xl font-bold text-[#2B2620]">
                奖励池速查
              </h3>
              <span className="hidden text-xs text-[#6B6355] md:block">
                只从现有池子里选，量级与成本匹配
              </span>
            </div>
            <table className="w-full border-collapse border border-[#2B2620]/20 bg-[#FFFDF6] text-left">
              <thead>
                <tr className="border-b-2 border-[#2B2620]/40">
                  <th
                    style={serif}
                    className="w-28 px-4 py-2.5 text-sm font-bold text-[#2F5D50]"
                  >
                    奖励
                  </th>
                  <th
                    style={serif}
                    className="w-20 px-4 py-2.5 text-sm font-bold text-[#2F5D50]"
                  >
                    类别
                  </th>
                  <th
                    style={serif}
                    className="px-4 py-2.5 text-sm font-bold text-[#2F5D50]"
                  >
                    投放参考
                  </th>
                </tr>
              </thead>
              <tbody>
                {rewardPool.map((row) => (
                  <tr
                    key={row.name}
                    className="border-b border-[#2B2620]/10 last:border-b-0"
                  >
                    <td className="px-4 py-2.5 align-top text-sm font-semibold text-[#2B2620]">
                      {row.name}
                    </td>
                    <td className="px-4 py-2.5 align-top">
                      <span className="border border-[#8A9B84]/50 px-1.5 py-0.5 text-[11px] text-[#6B6355]">
                        {row.category}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 align-top text-xs leading-relaxed text-[#6B6355]">
                      {row.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-4 border border-[#2B2620]/15 bg-[#FFFDF6] px-4 py-3">
              <p className="mb-2 text-xs font-semibold tracking-wider text-[#C0532F]">
                投放原则
              </p>
              <ul className="flex flex-col gap-1.5">
                {rewardPrinciples.map((principle, i) => (
                  <li key={i} className="flex gap-2 text-xs leading-relaxed text-[#6B6355]">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#C0532F]" />
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 底部提示 */}
        <p className="mt-12 border-t border-[#2B2620]/15 pt-4 text-xs leading-relaxed text-[#8A9B84]">
          注：以上实例与数值整理自官方公告及社区攻略（约 S2 赛季口径），随版本可能变动，投稿前建议以游戏内实测为准。
        </p>
      </div>
    </section>
  );
}
