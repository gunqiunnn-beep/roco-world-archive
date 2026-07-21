import WorldviewSection from '@/sections/WorldviewSection'
import CharactersSection from '@/sections/CharactersSection'
import DexSection from '@/sections/DexSection'
import MapSection from '@/sections/MapSection'
import QuestSection from '@/sections/QuestSection'

const navItems = [
  { href: '#worldview', label: '世界观' },
  { href: '#characters', label: '人物关系' },
  { href: '#dex', label: '精灵图鉴' },
  { href: '#map', label: '大陆地理' },
  { href: '#quest', label: '任务系统' },
]

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F1E3] text-[#2B2620]">
      {/* 站点头 */}
      <header className="border-b border-[#2B2620]/15">
        <div className="mx-auto max-w-6xl px-6 pb-8 pt-12">
          <p className="text-sm tracking-[0.3em] text-[#6B6355]">
            ROCOCO KINGDOM · WORLD ARCHIVE
          </p>
          <h1 className="font-serif mt-3 text-4xl font-bold text-[#2F5D50] md:text-5xl">
            洛克王国·世界档案馆
          </h1>
          <p className="mt-3 text-base text-[#6B6355]">
            卡洛西亚大陆调研笔记 · 献给任务设计师
          </p>
          <nav className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#2B2620]/15 pt-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#2F5D50] underline decoration-[#D9A441] decoration-2 underline-offset-4 hover:text-[#C0532F]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* 五大板块 */}
      <main className="mx-auto max-w-6xl px-6">
        <WorldviewSection />
        <CharactersSection />
        <DexSection />
        <MapSection />
        <QuestSection />
      </main>

      {/* 页脚 */}
      <footer className="border-t border-[#2B2620]/15">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <p className="text-sm text-[#6B6355]">
            资料来源：整理自《洛克王国：世界》官方公告与社区攻略，数值随版本可能变动，仅供参赛设计参考。
          </p>
        </div>
      </footer>
    </div>
  )
}
