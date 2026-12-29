import { Cases } from '@/components/home/Cases'
import { Documents } from '@/components/home/Documents'
import { Header } from '@/components/home/Header'
import { Hero } from '@/components/home/Hero'
import { Media } from '@/components/home/Media'
import { Risks } from '@/components/home/Risks'
import { Solutions } from '@/components/home/Solutions'
import { Specialists } from '@/components/home/Specialists'
import { Tariff } from '@/components/home/Tariff'
import { Team } from '@/components/home/Team'
import { home } from '@/data/home'

// Главная: Figma EcKBc3G43tWwM3XtI2hZwi, desktop 3015:1016, mobile 3020:479.
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Media />
        <Cases />
        {/* Team + Solutions 3016:1129: тёмный фон, белая секция заходит на него скруглением */}
        <div className="overflow-clip bg-bg-navy">
          <Team />
          <Solutions />
        </div>
        <Documents />
        {/* Risks + Tariff 3279:3115: белая секция заходит на тёмную скруглением снизу. Без overflow — внутри sticky */}
        <div className="bg-bg-navy">
          <Risks />
          <Tariff data={home.tariff} />
        </div>
        <Specialists />
      </main>
    </>
  )
}
