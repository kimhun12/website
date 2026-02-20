/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

// Helper component for icons since we are using lucide-react but the user's HTML used Material Symbols
import { 
  Heart as HeartIcon, 
  PawPrint, 
  Sparkles, 
  Utensils, 
  Frown, 
  Gem, 
  Star, 
  Clock,
  Home as HomeIcon,
  Image as ImageIcon,
  MessageCircle,
  User,
  Plus
} from "lucide-react";

const IMAGES = {
  hero: "https://lh3.googleusercontent.com/aida-public/AB6AXuCnq_VoiyVOGjp_fA0I1BYdu6jd2vutIllWkNx7W0ujwtR9jVvGPCwl8J8eDbpOZICjVgnDJKt-UsDBbjQ-1uyrbtuQ02re8Pc94e6xhj0AUg--iDayf8zKhNaRjeOAORMUdWvbI0zyI1U9Y8gHqQik3NEu6Q3-V5g0RpYRgDAUueOqappjSosoKoJuS06rVXPQn11lCye0uqI6GKkY8FMIiJdH6WZAGYbKutNVEwrU7nOLpnG_F-aEG4XLT0wRhDfcCJnH-Fi-fqf0",
  about: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9kI6b4p3_OFNVWsBh-2B_FQZroEoB1bgaNjOFGYpgtpeNXPIdQILEAiVuydIhBtTLb-1arWX_kdr9kvA06Ifx1S8TgK6ziAz3VEmuhSqfnTphnnQiomt86zl4JiDNkdmB1s9puqwoMf5iJyuwazl12iE4sf_4dluH0hMfASamO2pWigEIAEKPQxSr_vefosLa4jTDeglGpN5CYjMkPAyp3vgj7VVQSAWdPRgmSP4nmR5BB5pmdr4xsDWynrGO307Wk0HiWeGHszmV",
  sleeping: "https://lh3.googleusercontent.com/aida-public/AB6AXuCW6uAuftemH62ogo2MLoKISbCxqE1nRTpovhwxBak5LBxaWtBCSWD_2mS3Il4oqiy60L5RCNscaSvq5R5JRc-lcxjWDGqAK-GWHiNnmXm0ShzT8BQOBUXITK9220luW5uf_kj_l0RSjLromTRNj0WAV-AmKNvWJovzl6332_KOJEQ9BfDlpvRznJCICMxtXDmoO0sQMKLDPYQLyZjVsPGe4x-d8NYN9mptZN2aGY7bFZIvvhlnRduEhtmNhbaZY55p5QxjrPMKb9Sn",
  gallery: [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBJ3TsYziCXUMx4Pg5wduQOJGNOmIzExFka22jZghcUmQOkZanYWDSXWS3D87UpHnBsKQv8eom8Hg1V2YPRFjgBtFCtvO-NFy93qvP4l-Bdzg7DrGU0fwdMQC8d6OqH50Uua2RWVr1YFs8yAYzS794X6ZeePxAawqK4Lnt5txK4t9M0c-aPc19jRE7gfBsEcfoUo3DhpmCls4eQ4ItPmDMRYKbPdmhRoIn1AyNd7BiHclj-yoxPjLTNADmxdRjKRJbGj910uLdyfkQy",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDGtVLlJ7FNGFRtHlgfVKG-5Avj5HhenQzWo_x9cUnm5FUlP2btYZbojp6s71kn9vIettiNI3oxSiB98ooTe8ShombYSwhuu6zetBlWxgFx4rxrwS4u7Q7zjO-KqDwdR9n5Xp7P5-cLdaWx9KqlnUByAxvScnTOgHTr5vmteD-eQKJ9i8etTMGnBwej_OEziVoIg_D81hlilnxYbXvrQs4x1mgYDcAotvTgEqXPAZMVxYSwJAv8qS4HCXSl6KFN7lUZT2aSttpvh2Pr",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAEzue4S8N5LOUEQkx8pslNFT7UXJuEP2Q3EmwosbFRrqUScXlr1qcSPXrI2EVMWgDfzxY0_E6sAFJyTtP_32895zrRIvIj6xYNmMiC44GRi22ozvz8cj-14HfNVa4w4_HBVcyBtcWGC8KjD5joHBB4Wy4q9eH9T-jkQRqHgGN8oprw2zh0nWPngVfixAZrCpboihbRsd2xBO96foVQZO0tHbCzomA6_hYf2uDNkWgEU_XfSqWv2Iqzz_mm9ZxXjHw9SRruJdb0MIlc",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAuvvKLJRNO97pHJPT8w7taY6yznJHqz38Rnbpsg0Zbwd-FLICB5lt7R6V8CXzSPQlxLxHCHsNsKkt1qaLE4RUS78MgJZNrQva-NzSChAiHDvlNTlXGsQvbUlETrBjOTWULFpmTFKPkVy-vSrZkfHgh5YDj6gA2th497QjX8l6sPIO2CQNYjjSumdZUJ69SCHomNc_dbrPUWSWfXxa7QZGxHui2Ht2riph2y_dR6NRXYGV1E22O7hXe5F5SHv2Qhzvzt5qEqdW-oG-E"
  ]
};

export default function App() {
  return (
    <div className="min-h-screen pb-24">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 bg-bg-light/80 backdrop-blur-md px-6 py-4 flex justify-between items-center border-b border-accent/10">
        <div className="flex items-center gap-2">
          <PawPrint className="text-primary w-6 h-6" />
          <span className="font-serif font-bold text-xl tracking-tight">브리 🐾</span>
        </div>
        <button className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary hover:scale-110 transition-transform">
          <HeartIcon className="w-5 h-5 fill-primary" />
        </button>
      </nav>

      <main className="max-w-md mx-auto px-4">
        {/* HERO SECTION */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-8 pb-12 flex flex-col items-center text-center"
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-tr from-primary to-accent rounded-full blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative w-64 h-64 rounded-full border-8 border-white shadow-xl overflow-hidden bg-secondary">
              <img 
                className="w-full h-full object-cover" 
                src={IMAGES.hero} 
                alt="British Shorthair orange tabby cat" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute bottom-4 right-4 bg-primary text-white p-2 rounded-full shadow-lg">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <h1 className="mt-8 font-serif text-4xl font-bold tracking-tight text-primary">브리 🐾</h1>
          <p className="mt-3 text-lg font-medium opacity-80 leading-relaxed px-6">
            간식 앞에선 용감해지는<br />겁쟁이 고양이
          </p>
        </motion.section>

        {/* ABOUT ME SECTION */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <div className="bg-secondary rounded-3xl p-6 shadow-sm border border-accent/20">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 shadow-md">
                <img 
                  className="w-full h-full object-cover" 
                  src={IMAGES.about} 
                  alt="Cat face close up" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-1">나 좀 건드리지 마</h3>
                <p className="text-sm opacity-70">안녕! 난 브리야. 나랑 간식 먹을래?</p>
              </div>
            </div>
            <div className="space-y-3 text-sm leading-relaxed">
              <div className="flex justify-between border-b border-accent/30 pb-2">
                <span className="font-bold">Breed</span>
                <span>British Shorthair</span>
              </div>
              <div className="flex justify-between border-b border-accent/30 pb-2">
                <span className="font-bold">Fur</span>
                <span>White chin, Orange tabby</span>
              </div>
              <div className="flex justify-between border-b border-accent/30 pb-2">
                <span className="font-bold">Eyes</span>
                <span>Golden-green</span>
              </div>
              <div className="flex justify-between border-b border-accent/30 pb-2">
                <span className="font-bold">Personality</span>
                <span>겉으론 도도하고 속으론 쫄보</span>
              </div>
              <div className="pt-2">
                <span className="font-bold text-primary block mb-1">Special Skill</span>
                <p className="bg-white/50 p-3 rounded-xl italic">
                  "간식 구걸은 타이밍이야. 눈빛 발사!" (세계 최고 수준)
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* PERSONALITY TRAITS */}
        <section className="mb-12">
          <div className="grid grid-cols-4 gap-3">
            {[
              { icon: <Frown className="w-6 h-6" />, label: "겁쟁이" },
              { icon: <Utensils className="w-6 h-6" />, label: "간식러버" },
              { icon: <HeartIcon className="w-6 h-6" />, label: "츤데레" },
              { icon: <Gem className="w-6 h-6" />, label: "도도함" },
            ].map((trait, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="flex flex-col items-center"
              >
                <div className="w-14 h-14 rounded-full bg-accent/30 flex items-center justify-center mb-2 text-primary">
                  {trait.icon}
                </div>
                <span className="text-xs font-bold">{trait.label}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SPECIAL SKILL: BEGGING PROCESS */}
        <section className="mb-12">
          <h2 className="font-serif text-2xl font-bold mb-6 flex items-center gap-2">
            <Star className="text-primary w-6 h-6 fill-primary" />
            브리의 간식 구걸 4단계
          </h2>
          <div className="space-y-6 relative ml-4 border-l-2 border-accent/40 pl-8 py-2">
            {[
              { title: "무심한 척", desc: "관심 없는 척 뒤돌아 앉아 집사의 시선을 끌어요." },
              { title: "처량한 야옹", desc: "세상에서 가장 슬픈 눈으로 집사를 바라봅니다." },
              { title: "앞발 툭툭", desc: "말이 안 통하면 물리적 접촉 시작! 솜방망이 공격." },
              { title: "간식 GET", desc: "승리의 간식을 맛있게 냠냠하며 행복해하기.", highlight: true },
            ].map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className={`absolute -left-[45px] top-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step.highlight ? 'bg-accent text-primary' : 'bg-primary text-white'}`}>
                  {i + 1}
                </div>
                <h4 className={`font-bold mb-1 ${step.highlight ? 'text-primary' : ''}`}>{step.title}</h4>
                <p className="text-sm opacity-70 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* DAILY LIFE */}
        <section className="mb-12">
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-accent/20">
            <div className="relative h-48 bg-secondary overflow-hidden">
              <img 
                className="w-full h-full object-cover" 
                src={IMAGES.sleeping} 
                alt="Orange cat sleeping" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent text-white">
                <p className="text-sm font-medium">오후 2시, 낮잠 중 (방해 금지)</p>
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Clock className="text-primary w-5 h-5" />
                Daily Timeline
              </h3>
              <div className="space-y-4">
                {[
                  { time: "08:00", task: "집사 깨우기 & 아침 식사" },
                  { time: "14:00", task: "햇살 드는 창가에서 낮잠" },
                  { time: "19:00", task: "퇴근한 집사에게 간식 구걸" },
                  { time: "23:00", task: "밤의 우다다 (Zoomies time!)" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded w-16 text-center">
                      {item.time}
                    </span>
                    <p className="text-sm">{item.task}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="mb-12">
          <h2 className="font-serif text-2xl font-bold mb-6">Gallery</h2>
          <div className="grid grid-cols-2 gap-4">
            {IMAGES.gallery.map((img, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.05 }}
                className="aspect-square rounded-2xl overflow-hidden shadow-sm bg-secondary"
              >
                <img 
                  className="w-full h-full object-cover" 
                  src={img} 
                  alt={`Gallery ${i}`} 
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="text-center pt-8 border-t border-accent/20 pb-12">
          <p className="font-serif font-bold text-lg mb-4">브리를 응원해주세요 🐾🧡</p>
          <div className="flex justify-center gap-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-primary text-white rounded-full font-bold shadow-lg shadow-primary/30 flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              간식 조공하기
            </motion.button>
          </div>
          <p className="mt-8 text-xs opacity-40">© 2024 Bree the Cat Profile</p>
        </footer>
      </main>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-accent/10 px-6 py-3 flex justify-around items-center max-w-md mx-auto z-50">
        <button className="text-primary flex flex-col items-center gap-1">
          <HomeIcon className="w-6 h-6" />
          <span className="text-[10px] font-bold">홈</span>
        </button>
        <button className="text-slate-400 flex flex-col items-center gap-1">
          <ImageIcon className="w-6 h-6" />
          <span className="text-[10px] font-bold">갤러리</span>
        </button>
        <button className="text-slate-400 flex flex-col items-center gap-1">
          <MessageCircle className="w-6 h-6" />
          <span className="text-[10px] font-bold">메시지</span>
        </button>
        <button className="text-slate-400 flex flex-col items-center gap-1">
          <User className="w-6 h-6" />
          <span className="text-[10px] font-bold">프로필</span>
        </button>
      </div>
    </div>
  );
}
