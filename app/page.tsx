"use client";

import { useEffect, useRef } from "react";

/* ─────────────────────── types ─────────────────────── */
interface Member {
  emoji: string;
  name: string;
  branch: string;
  color: string;
  bio: string;
  hanguelChar: string;
  hanguelMeaning: string;
}

/* ─────────────────────── data ──────────────────────── */
const members: Member[] = [
  {
    emoji: "🎸", name: "ก๊าด", branch: "Content",
    color: "#7C3AED",
    bio: "สายดนตรีและกีฬา รักอิสระ ชอบฟังเพลง ร้องเพลง เล่นดนตรี ออกกำลังกาย และดูบอล ถ้าได้ทำงานที่ชอบก็ทำได้ทั้งวันทั้งคืน",
    hanguelChar: "가", hanguelMeaning: "ก — เสียงแรก เปิดทุกอย่าง",
  },
  {
    emoji: "🎬", name: "เอ็ม", branch: "Content",
    color: "#5F27CD",
    bio: "สายดูหนังและตีความ ชอบอ่านบทละคร สนใจการเขียนบทความ อินโทรเวิร์ตที่อยากเปิดรับ Connection ใหม่ ๆ โรงหนังคือบ้านหลังที่สอง",
    hanguelChar: "말", hanguelMeaning: "말 — คำพูด เรื่องราว",
  },
  {
    emoji: "🎨", name: "ยีนส์", branch: "Design",
    color: "#9E7EC8",
    bio: "สายครีเอทีฟที่ชอบแมวและเลขแปด อยากทำงานกับคนเก่ง ๆ ในบรรยากาศสนุก ไม่กดดัน เพิ่งเคยเข้าค่ายลักษณะนี้ครั้งแรก",
    hanguelChar: "빛", hanguelMeaning: "빛 — แสง ความสร้างสรรค์",
  },
  {
    emoji: "🎮", name: "ภูกันต์", branch: "Design",
    color: "#6C3483",
    bio: "สายอนิเมะ หมาโกลเด้น และวอลเลย์บอล อยากให้บ้านมีฟีลเหมือนนั่งเม้ามอยกับเพื่อนสนิท ความสามารถพิเศษ: นอนได้ตลอดเวลา 55555",
    hanguelChar: "꿈", hanguelMeaning: "꿈 — ความฝัน จินตนาการ",
  },
  {
    emoji: "🐈", name: "แบม", branch: "Programming",
    color: "#2D1B69",
    bio: "ทาสแมวผู้ชอบฟังเพลงเศร้าและดูการ์ตูน มีเอกลักษณ์เรื่องการพูดและการพิมพ์ ชอบหาอะไรใหม่ ๆ ทำจนตารางชีวิตแน่นเหมือนคนดัง",
    hanguelChar: "별", hanguelMeaning: "별 — ดาว เอกลักษณ์",
  },
  {
    emoji: "🌱", name: "มอธ", branch: "Marketing",
    color: "#4A235A",
    bio: "สาย Positive Energy ชอบรับฟัง ให้กำลังใจ และซัปพอร์ตเพื่อน ๆ ชอบฟิตเนส อ่านหนังสือ เล่นเกมและบอร์ดเกม เหตุผลหลักที่มาค่ายคืออยากเที่ยว 55555",
    hanguelChar: "힘", hanguelMeaning: "힘 — พลัง กำลังใจ",
  },
  {
    emoji: "🍫", name: "ปันปัน", branch: "Marketing",
    color: "#7D6608",
    bio: "สายชิลจาก Fudan University, Shanghai ชอบช็อกโกแลต คอนเสิร์ต และการนอน มีความสามารถด้านการเล่นมุกตลกแม้จะอยู่ต่างภาษา",
    hanguelChar: "쉼", hanguelMeaning: "쉼 — การพักผ่อน ความสงบ",
  },
  {
    emoji: "🧠", name: "เชฟวี่", branch: "Programming",
    color: "#512E5F",
    bio: "สายเนิร์ด ชอบปรัชญา แมว หนัง อนิเมะ และยิม มีไอเดียเป็นพันอย่างในหนึ่งวัน INTP 5w4 พร้อมคุยเรื่อง MBTI",
    hanguelChar: "생", hanguelMeaning: "생 — ชีวิต ความคิด",
  },
];

const branchBadge: Record<string, { bg: string; text: string }> = {
  Content:     { bg: "#EDE9FE", text: "#5B21B6" },
  Design:      { bg: "#F3E8FF", text: "#7E22CE" },
  Programming: { bg: "#E0E7FF", text: "#3730A3" },
  Marketing:   { bg: "#F5F3FF", text: "#6D28D9" },
};

const vowels = [
  { symbol: "·", label: "จ ฟ้า (天)", desc: "จุดกลม แทนดวงอาทิตย์", color: "#7C3AED" },
  { symbol: "—", label: "지 ดิน (地)", desc: "เส้นนอน แทนพื้นโลกที่ราบเรียบ", color: "#9E7EC8", wide: true },
  { symbol: "|", label: "인 คน (人)", desc: "เส้นตั้ง แทนคนยืนตรง", color: "#2D1B69" },
];

const consonants = [
  { glyph: "ㄱ", name: "อาง", desc: "เสียงเพดานอ่อน", color: "#2D1B69" },
  { glyph: "ㄴ", name: "นีอิน", desc: "เสียงปุ่มเหงือก", color: "#5F27CD" },
  { glyph: "ㅁ", name: "มีอึม", desc: "เสียงริมฝีปาก", color: "#9E7EC8" },
  { glyph: "ㅅ", name: "ชีอึม", desc: "เสียงฟัน", color: "#1a1a2e" },
  { glyph: "ㅇ", name: "อีอึง", desc: "เสียงคอ", color: "#4C2E9E" },
];

const allConsonants = [
  { g:"ㄱ", name:"기역", thai:"ก (เพดานอ่อน)", type:"basic",    color:"#2D1B69" },
  { g:"ㄴ", name:"니은", thai:"น (ปุ่มเหงือก)", type:"basic",   color:"#4C2E9E" },
  { g:"ㄷ", name:"디귿", thai:"ด (ปุ่มเหงือก)",  type:"basic",  color:"#5F27CD" },
  { g:"ㄹ", name:"리을", thai:"ล/ร",             type:"basic",  color:"#7C3AED" },
  { g:"ㅁ", name:"미음", thai:"ม (ริมฝีปาก)",    type:"basic",  color:"#9E7EC8" },
  { g:"ㅂ", name:"비읍", thai:"บ (ริมฝีปาก)",    type:"basic",  color:"#A78BFA" },
  { g:"ㅅ", name:"시옷", thai:"ซ (ฟัน)",         type:"basic",  color:"#2D1B69" },
  { g:"ㅇ", name:"이응", thai:"— / ง (คอ)",      type:"basic",  color:"#4C2E9E" },
  { g:"ㅈ", name:"지읒", thai:"จ (เพดาน)",        type:"basic", color:"#5F27CD" },
  { g:"ㅊ", name:"치읓", thai:"ช (พ่นลม)",        type:"aspirated", color:"#7C3AED" },
  { g:"ㅋ", name:"키읔", thai:"ค (พ่นลม)",        type:"aspirated", color:"#9E7EC8" },
  { g:"ㅌ", name:"티읕", thai:"ท (พ่นลม)",        type:"aspirated", color:"#A78BFA" },
  { g:"ㅍ", name:"피읖", thai:"พ (พ่นลม)",        type:"aspirated", color:"#7C3AED" },
  { g:"ㅎ", name:"히읗", thai:"ฮ (ลำคอ)",        type:"aspirated", color:"#5F27CD" },
];

const allVowels = [
  { g:"ㅏ", name:"아",  thai:"อา",  formula:"| + ·",   group:"basic"   },
  { g:"ㅓ", name:"어",  thai:"ออ",  formula:"· + |",   group:"basic"   },
  { g:"ㅗ", name:"오",  thai:"โอ",  formula:"· + —",   group:"basic"   },
  { g:"ㅜ", name:"우",  thai:"อู",  formula:"— + ·",   group:"basic"   },
  { g:"ㅡ", name:"으",  thai:"อึ",  formula:"—",       group:"basic"   },
  { g:"ㅣ", name:"이",  thai:"อี",  formula:"|",       group:"basic"   },
  { g:"ㅑ", name:"야",  thai:"ยา",  formula:"| + ··",  group:"double"  },
  { g:"ㅕ", name:"여",  thai:"ยอ",  formula:"·· + |",  group:"double"  },
  { g:"ㅛ", name:"요",  thai:"โย",  formula:"·· + —",  group:"double"  },
  { g:"ㅠ", name:"유",  thai:"ยู",  formula:"— + ··",  group:"double"  },
  { g:"ㅐ", name:"애",  thai:"แอ",  formula:"ㅏ + ㅣ", group:"compound"},
  { g:"ㅔ", name:"에",  thai:"เอ",  formula:"ㅓ + ㅣ", group:"compound"},
  { g:"ㅒ", name:"얘",  thai:"แย",  formula:"ㅑ + ㅣ", group:"compound"},
  { g:"ㅖ", name:"예",  thai:"เย",  formula:"ㅕ + ㅣ", group:"compound"},
  { g:"ㅘ", name:"와",  thai:"วา",  formula:"ㅗ + ㅏ", group:"compound"},
  { g:"ㅚ", name:"외",  thai:"เวอ", formula:"ㅗ + ㅣ", group:"compound"},
  { g:"ㅙ", name:"왜",  thai:"แว",  formula:"ㅗ + ㅐ", group:"compound"},
  { g:"ㅝ", name:"워",  thai:"วอ",  formula:"ㅜ + ㅓ", group:"compound"},
  { g:"ㅞ", name:"웨",  thai:"เว",  formula:"ㅜ + ㅔ", group:"compound"},
  { g:"ㅟ", name:"위",  thai:"วี",  formula:"ㅜ + ㅣ", group:"compound"},
  { g:"ㅢ", name:"의",  thai:"อึย", formula:"ㅡ + ㅣ", group:"compound"},
];

const syllableExamples = [
  { word:"한", parts:["ㅎ","ㅏ","ㄴ"], meaning:"หนึ่ง / เกาหลี", color:"#2D1B69" },
  { word:"글", parts:["ㄱ","ㅡ","ㄹ"], meaning:"อักษร / ตัวหนังสือ", color:"#5F27CD" },
  { word:"집", parts:["ㅈ","ㅣ","ㅂ"], meaning:"บ้าน", color:"#7C3AED" },
  { word:"밥", parts:["ㅂ","ㅏ","ㅂ"], meaning:"ข้าว", color:"#9E7EC8" },
];

const history = [
  { year:"1397", event:"พระเจ้าเซจงประสูติ", detail:"กษัตริย์องค์ที่ 4 แห่งราชวงศ์โชซอน ผู้ทรงสร้างฮันกึล", icon:"👑" },
  { year:"1443", event:"สร้าง 훈민정음", detail:"ทรงสร้างอักษรฮันกึลเสร็จสมบูรณ์ 28 ตัว พร้อม Hall of Worthies", icon:"✍️" },
  { year:"1446", event:"ประกาศใช้อย่างเป็นทางการ", detail:"เผยแพร่ 훈민정음 แก่ประชาชน พร้อมคู่มือการออกเสียง", icon:"📜" },
  { year:"1894", event:"ประกาศใช้ในราชการ", detail:"รัฐบาลโชซอนประกาศให้ฮันกึลเป็นอักษรทางการ", icon:"🏛️" },
  { year:"1945", event:"มาตรฐานหลังอิสรภาพ", detail:"เกาหลีใต้มาตรฐานการสะกดคำและระบบอักษรสมัยใหม่", icon:"🇰🇷" },
  { year:"ปัจจุบัน", event:"อักษรวิทยาศาสตร์ที่สุดในโลก", detail:"UNESCO ยกย่อง ฮันกึลออกแบบตามหลักสัทศาสตร์อย่างสมบูรณ์แบบ", icon:"🌍" },
];

/* ─────────────────────── utils ─────────────────────── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("opacity-100", "translate-y-0");
          el.classList.remove("opacity-0", "translate-y-8");
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function WaveDivider({ from, to }: { from: string; to: string }) {
  return (
    <div className="relative w-full overflow-hidden" style={{ height: 72, background: to }}>
      <svg viewBox="0 0 1200 72" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
        <path d="M0,36 C300,72 600,0 900,36 C1050,54 1150,20 1200,36 L1200,0 L0,0 Z" fill={from} />
      </svg>
    </div>
  );
}

function Heading({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2 className={`text-3xl md:text-4xl font-black text-center mb-3 ${light ? "text-white" : "text-gray-900"}`}
      style={{ fontFamily: "var(--font-noto-thai), sans-serif" }}>
      <span style={{ display: "inline-block", animation: "spin 8s linear infinite" }}>✦</span>
      {" "}{children}{" "}
      <span style={{ display: "inline-block", animation: "spin 8s linear infinite", animationDelay: ".4s" }}>✦</span>
    </h2>
  );
}

/* ─────────────────────── page ──────────────────────── */
export default function HangeulHousePage() {
  const heroRef         = useReveal();
  const houseRef        = useReveal();
  const vowelRef        = useReveal();
  const memberRef       = useReveal();
  const consonantRef    = useReveal();
  const syllableRef     = useReveal();
  const allConsonantRef = useReveal();
  const allVowelRef     = useReveal();
  const historyRef      = useReveal();
  const groundRef       = useReveal();
  const beyondRef       = useReveal();

  return (
    <>
      <style>{`
        @keyframes float  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes spin   { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes twinkle{ 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.8)} }
        .float { animation: float 3.5s ease-in-out infinite; }
        .star  { display:inline-block; animation: twinkle 2.5s ease-in-out infinite; }
      `}</style>

      <main style={{ background: "#EEEAE4", fontFamily: "var(--font-noto-thai), var(--font-geist-sans), sans-serif", overflowX: "hidden" }}>

        {/* ── Top colour bar ── */}
        <div className="w-full h-3 flex sticky top-0 z-50">
          {["#2D1B69","#4C2E9E","#7C3AED","#A78BFA","#DDD6FE","#EDE9FE"].map(c => (
            <div key={c} className="flex-1" style={{ background: c }} />
          ))}
        </div>

        {/* ════════════ HERO — 한글 ════════════ */}
        <section className="relative overflow-hidden" style={{ background: "#EEEAE4" }}>
          {/* floating blobs */}
          {[
            { c:"#C4B5FD", w:120, h:120, top:40,  left:"5%",  d:"0s"   },
            { c:"#7C3AED", w:60,  h:60,  top:180, right:"8%", d:"1s"   },
            { c:"#DDD6FE", w:40,  h:40,  bottom:60,left:"20%",d:".6s"  },
          ].map((b,i) => (
            <div key={i} className="absolute rounded-full float pointer-events-none"
              style={{ width:b.w, height:b.h, background:b.c+"66", top:b.top,
                left:(b as any).left, right:(b as any).right, bottom:(b as any).bottom,
                animationDelay:b.d }} />
          ))}

          <div ref={heroRef}
            className="relative max-w-5xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center opacity-0 translate-y-8 transition-all duration-700">

            {/* 한글 big type */}
            <div className="select-none">
              <div className="text-[9rem] md:text-[11rem] font-black leading-none"
                style={{ fontFamily:"var(--font-noto-kr), sans-serif", color:"#2D1B69" }}>한</div>
              <div className="relative inline-block">
                <div className="text-[9rem] md:text-[11rem] font-black leading-none"
                  style={{ fontFamily:"var(--font-noto-kr), sans-serif", color:"#2D1B69" }}>글</div>
                <div className="absolute inset-0 flex flex-col justify-center gap-5 pl-8 pointer-events-none">
                  {["#7C3AED","#A78BFA","#7C3AED"].map((c,i) => (
                    <div key={i} className="h-6 rounded-sm opacity-80" style={{ background:c, width:"55%" }} />
                  ))}
                </div>
              </div>
            </div>

            {/* right text */}
            <div className="flex flex-col gap-5">
              <p className="text-xs text-purple-400 tracking-widest uppercase font-semibold">
                훈민정음 · สร้าง 1443 / ประกาศใช้ 1446
              </p>
              <p className="text-gray-700 leading-relaxed">
                อักษรเกาหลีที่ถูกออกแบบขึ้นโดยพระเจ้าเซจงมหาราช ไม่ได้วิวัฒนาการมาเอง
                พยัญชนะเลียนรูปปากและลิ้นขณะออกเสียง สระสร้างจากฟ้า ดิน และคน
              </p>
              <div className="border-l-4 pl-5" style={{ borderColor:"#7C3AED" }}>
                <p className="text-2xl font-bold text-purple-900 mb-2"
                  style={{ fontFamily:"var(--font-noto-kr), sans-serif" }}>
                  나랏말ᄊᆞ미 듕귀에 달아
                </p>
                <p className="text-sm text-gray-500 italic">
                  &ldquo;ภาษาของประเทศเราต่างจากจีน...&rdquo; คำนำของหุนมินจองอึม
                </p>
              </div>
            </div>
          </div>

          <WaveDivider from="#EEEAE4" to="#9E7EC8" />
        </section>

        {/* ════════════ HANGEUL HOUSE ════════════ */}
        <section style={{ background:"#9E7EC8" }}>
          <span className="star absolute text-yellow-300 text-2xl" style={{ top:16, left:40 }}>✦</span>
          <span className="star absolute text-yellow-300 text-xl" style={{ top:24, right:60, animationDelay:".5s" }}>✶</span>

          <div ref={houseRef}
            className="max-w-4xl mx-auto px-6 py-20 text-center opacity-0 translate-y-8 transition-all duration-700">
            <Heading light>🌈 HANGEUL HOUSE — 한글</Heading>
            <p className="text-purple-100 text-lg font-bold mb-2">Different Colors, Same Home.</p>
            <p className="text-purple-200 mb-8">ต่างคน ต่างสีสัน แต่เป็นบ้านเดียวกัน</p>

            <div className="rounded-3xl px-8 py-6 text-left shadow-lg inline-block max-w-2xl"
              style={{ background:"#fff" }}>
              <p className="text-xs font-bold text-purple-500 mb-2 tracking-widest uppercase">Our Vibe</p>
              <p className="text-gray-700 leading-relaxed text-sm">
                จากที่อ่านเรซูโม้ของทุกคน เราว่าสไตล์บ้านเราค่อนข้างเป็น{" "}
                <span className="font-bold text-purple-700">Chill, Playful & Supportive</span>{" "}
                ชอบความเป็นกันเอง ไม่ตึงเกินไป เปิดใจรับฟังกัน
                อยากเรียนรู้จากเพื่อนต่างสาย และอยากสนิทกันต่อแม้จบค่ายแล้ว 🏡
              </p>
            </div>
          </div>

          <WaveDivider from="#9E7EC8" to="#EEEAE4" />
        </section>

        {/* ════════════ VOWELS 천지인 ════════════ */}
        <section style={{ background:"#EEEAE4" }}>
          <div ref={vowelRef}
            className="max-w-5xl mx-auto px-6 py-20 opacity-0 translate-y-8 transition-all duration-700">
            <Heading>สระ ฟ้า · ดิน · คน <span className="text-purple-400">(천지인)</span></Heading>
            <p className="text-center text-gray-500 mb-12 text-sm">
              สระทั้งหมดประกอบจากเส้นพื้นฐานสามแบบนี้ เช่น{" "}
              <span className="font-mono text-purple-700">|+·=ㅏ</span> และ{" "}
              <span className="font-mono text-purple-700">·+—=ㅗ</span>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {vowels.map((v) => (
                <div key={v.label}
                  className="bg-white rounded-2xl p-8 flex flex-col gap-4 shadow-sm border border-purple-100 hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                  <div className="h-12 flex items-center">
                    {v.wide
                      ? <div className="w-14 h-3 rounded-sm" style={{ background: v.color }} />
                      : v.symbol === "|"
                        ? <div className="w-3 h-10 rounded-sm" style={{ background: v.color }} />
                        : <span className="text-3xl font-black" style={{ color: v.color }}>•</span>
                    }
                  </div>
                  <div>
                    <p className="font-bold text-purple-900">{v.label}</p>
                    <p className="text-sm text-purple-400 mt-1">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════ MEMBERS ════════════ */}
        <section style={{ background:"#F5F0FF" }}>
          <WaveDivider from="#EEEAE4" to="#F5F0FF" />
          <div ref={memberRef}
            className="max-w-5xl mx-auto px-6 py-20 opacity-0 translate-y-8 transition-all duration-700">
            <Heading>Meet Hangeul — สมาชิก 8 คน 4 สาขา</Heading>
            <p className="text-center text-gray-500 mb-12 text-sm">
              แต่ละคนมีอักษรประจำตัวที่สะท้อนตัวตน
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {members.map((m) => (
                <div key={m.name}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col gap-3">
                  {/* branch */}
                  <span className="self-start text-xs font-bold px-3 py-1 rounded-full"
                    style={{ background: branchBadge[m.branch].bg, color: branchBadge[m.branch].text }}>
                    {m.branch}
                  </span>

                  {/* emoji + 한글 char */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-3xl">{m.emoji}</span>
                      <span className="text-xl font-black" style={{ color: m.color,
                        fontFamily:"var(--font-noto-thai), sans-serif" }}>{m.name}</span>
                    </div>
                    <span className="text-4xl font-black opacity-20"
                      style={{ fontFamily:"var(--font-noto-kr), sans-serif", color: m.color }}>
                      {m.hanguelChar}
                    </span>
                  </div>

                  {/* bio */}
                  <p className="text-xs text-gray-600 leading-relaxed flex-1">{m.bio}</p>

                  {/* 한글 meaning */}
                  <div className="rounded-xl px-3 py-2 mt-auto"
                    style={{ background: m.color + "15", border: `1.5px dashed ${m.color}44` }}>
                    <span className="text-sm font-black mr-2"
                      style={{ fontFamily:"var(--font-noto-kr), sans-serif", color: m.color }}>
                      {m.hanguelChar}
                    </span>
                    <span className="text-xs text-gray-500">{m.hanguelMeaning}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <WaveDivider from="#F5F0FF" to="#2D1B69" />
        </section>

        {/* ════════════ CONSONANTS ════════════ */}
        <section style={{ background:"#2D1B69" }}>
          <div ref={consonantRef}
            className="max-w-5xl mx-auto px-6 py-20 opacity-0 translate-y-8 transition-all duration-700">
            <Heading light>พยัญชนะแม่ห้าตัว เลียนรูปอวัยวะออกเสียง</Heading>
            <p className="text-purple-300 text-center text-sm mb-12">
              พยัญชนะที่เหลือได้จากการเติมขีดให้หัวตัวนี้ เช่น{" "}
              <span className="font-mono text-purple-200"
                style={{ fontFamily:"var(--font-noto-kr), sans-serif" }}>
                ㄱ→ㅋ, ㄴ→ㄷ→ㄹ, ㅅ→ㅈ→ㅊ
              </span>
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              {consonants.map((c) => (
                <div key={c.glyph}
                  className="bg-white rounded-2xl p-6 flex flex-col gap-3 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
                  <span className="text-5xl font-black" style={{ color: c.color,
                    fontFamily:"var(--font-noto-kr), sans-serif" }}>{c.glyph}</span>
                  <div>
                    <p className="font-bold text-gray-800 text-sm">{c.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <WaveDivider from="#2D1B69" to="#EEEAE4" />
        </section>

        {/* ════════════ SYLLABLE BLOCK ════════════ */}
        <section style={{ background:"#EEEAE4" }}>
          <div ref={syllableRef}
            className="max-w-5xl mx-auto px-6 py-20 opacity-0 translate-y-8 transition-all duration-700">
            <Heading>ระบบพยางค์ — วิธีสร้างคำ</Heading>
            <p className="text-center text-gray-500 mb-4 text-sm">
              แต่ละพยางค์เกาหลีประกอบจาก <span className="font-bold text-purple-700">พยัญชนะต้น + สระ + พยัญชนะท้าย (받침)</span>
            </p>
            <p className="text-center text-gray-400 mb-12 text-xs">
              พยัญชนะท้ายอาจมีหรือไม่มีก็ได้ เช่น 아 (อา) ไม่มี받침, 한 (ฮัน) มี ㄴ เป็น받침
            </p>

            {/* structure diagram */}
            <div className="flex justify-center mb-12">
              <div className="bg-white rounded-3xl p-8 shadow-md border border-purple-100 inline-flex flex-col items-center gap-4">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl px-4 py-3 text-sm font-bold" style={{ background:"#EDE9FE", color:"#4C2E9E" }}>
                    <div className="text-2xl font-black mb-1" style={{ fontFamily:"var(--font-noto-kr)" }}>C</div>
                    พยัญชนะต้น<br/><span className="text-xs font-normal text-gray-400">(ต้องมี / ใส่ ㅇ แทน)</span>
                  </div>
                  <div className="rounded-xl px-4 py-3 text-sm font-bold" style={{ background:"#C4B5FD", color:"#2D1B69" }}>
                    <div className="text-2xl font-black mb-1" style={{ fontFamily:"var(--font-noto-kr)" }}>V</div>
                    สระ<br/><span className="text-xs font-normal text-purple-700">(ต้องมี)</span>
                  </div>
                  <div className="rounded-xl px-4 py-3 text-sm font-bold" style={{ background:"#F3E8FF", color:"#6B21A8" }}>
                    <div className="text-2xl font-black mb-1" style={{ fontFamily:"var(--font-noto-kr)" }}>C?</div>
                    받침<br/><span className="text-xs font-normal text-gray-400">(ไม่บังคับ)</span>
                  </div>
                </div>
                <div className="text-gray-400 text-sm">↓ รวมกันเป็น 1 ช่อง ↓</div>
                <div className="text-7xl font-black" style={{ fontFamily:"var(--font-noto-kr)", color:"#2D1B69" }}>가</div>
              </div>
            </div>

            {/* examples */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
              {syllableExamples.map((ex) => (
                <div key={ex.word} className="bg-white rounded-2xl p-5 shadow-sm border border-purple-100 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                  <div className="text-6xl font-black mb-3" style={{ fontFamily:"var(--font-noto-kr)", color: ex.color }}>{ex.word}</div>
                  <div className="flex justify-center gap-2 mb-3">
                    {ex.parts.map((p, i) => (
                      <span key={i} className="rounded-lg px-2 py-1 text-sm font-black"
                        style={{ background: ex.color+"18", color: ex.color, fontFamily:"var(--font-noto-kr)" }}>{p}</span>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500">{ex.meaning}</p>
                </div>
              ))}
            </div>
          </div>
          <WaveDivider from="#EEEAE4" to="#4C2E9E" />
        </section>

        {/* ════════════ ALL CONSONANTS ════════════ */}
        <section style={{ background:"#4C2E9E" }}>
          <div ref={allConsonantRef}
            className="max-w-5xl mx-auto px-6 py-20 opacity-0 translate-y-8 transition-all duration-700">
            <Heading light>พยัญชนะครบทั้ง 14 ตัว</Heading>
            <p className="text-purple-300 text-center text-sm mb-4">
              แบ่งเป็น Basic (ต้นแบบ) และ Aspirated (เติมลม / ขีดเพิ่ม)
            </p>
            <div className="flex justify-center gap-4 mb-10 text-xs font-bold">
              <span className="px-3 py-1 rounded-full" style={{ background:"#ffffff22", color:"#EDE9FE" }}>⬛ Basic — ต้นแบบ</span>
              <span className="px-3 py-1 rounded-full" style={{ background:"#A78BFA44", color:"#DDD6FE" }}>🔆 Aspirated — พ่นลม</span>
            </div>
            <div className="grid grid-cols-7 gap-3">
              {allConsonants.map((c) => (
                <div key={c.g}
                  className="rounded-2xl p-3 text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200"
                  style={{ background: c.type === "aspirated" ? "#A78BFA22" : "#ffffff", border: `1.5px solid ${c.type === "aspirated" ? "#A78BFA55" : "#E9D5FF"}` }}>
                  <div className="text-4xl font-black mb-1" style={{ fontFamily:"var(--font-noto-kr)", color: c.type === "aspirated" ? "#C4B5FD" : c.color }}>{c.g}</div>
                  <p className="text-xs font-bold" style={{ fontFamily:"var(--font-noto-kr)", color: c.type === "aspirated" ? "#DDD6FE" : c.color }}>{c.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: c.type === "aspirated" ? "#A78BFA" : "#6B7280" }}>{c.thai}</p>
                </div>
              ))}
            </div>
          </div>
          <WaveDivider from="#4C2E9E" to="#EEEAE4" />
        </section>

        {/* ════════════ ALL VOWELS ════════════ */}
        <section style={{ background:"#EEEAE4" }}>
          <div ref={allVowelRef}
            className="max-w-5xl mx-auto px-6 py-20 opacity-0 translate-y-8 transition-all duration-700">
            <Heading>สระครบทั้ง 21 ตัว</Heading>
            <p className="text-center text-gray-500 mb-4 text-sm">
              สร้างจาก 3 เส้นพื้นฐาน <span className="font-mono font-bold text-purple-700">· — |</span> ผสมกันเป็นสระทุกตัว
            </p>
            <div className="flex justify-center gap-4 mb-10 text-xs font-bold">
              {[
                { label:"Basic", bg:"#EDE9FE", color:"#4C2E9E", key:"basic" },
                { label:"Double (ยาวขึ้น)", bg:"#DDD6FE", color:"#2D1B69", key:"double" },
                { label:"Compound (ผสม)", bg:"#F3E8FF", color:"#6B21A8", key:"compound" },
              ].map(t => (
                <span key={t.key} className="px-3 py-1 rounded-full" style={{ background:t.bg, color:t.color }}>{t.label}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-3">
              {allVowels.map((v) => {
                const pal = v.group === "basic"
                  ? { bg:"#ffffff", border:"#C4B5FD", glyph:"#2D1B69", sub:"#9E7EC8" }
                  : v.group === "double"
                  ? { bg:"#F5F3FF", border:"#A78BFA", glyph:"#4C2E9E", sub:"#7C3AED" }
                  : { bg:"#EDE9FE", border:"#7C3AED", glyph:"#2D1B69", sub:"#5F27CD" };
                return (
                  <div key={v.g}
                    className="rounded-2xl p-3 text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200"
                    style={{ background: pal.bg, border:`1.5px solid ${pal.border}66` }}>
                    <div className="text-4xl font-black mb-1" style={{ fontFamily:"var(--font-noto-kr)", color: pal.glyph }}>{v.g}</div>
                    <p className="text-xs font-bold" style={{ color: pal.glyph }}>{v.thai}</p>
                    <p className="text-xs mt-0.5 font-mono" style={{ color: pal.sub }}>{v.formula}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ════════════ HISTORY ════════════ */}
        <section style={{ background:"#2D1B69" }}>
          <WaveDivider from="#EEEAE4" to="#2D1B69" />
          <div ref={historyRef}
            className="max-w-3xl mx-auto px-6 py-20 opacity-0 translate-y-8 transition-all duration-700">
            <Heading light>ประวัติ 한글 — จากแนวคิดสู่โลก</Heading>
            <p className="text-purple-300 text-center text-sm mb-12">
              UNESCO ยกย่องฮันกึลว่าเป็นอักษรที่มีหลักวิทยาศาสตร์ที่สุดในโลก
            </p>
            <div className="flex flex-col gap-0">
              {history.map((h, i) => (
                <div key={h.year} className="flex gap-5 items-start">
                  {/* timeline line */}
                  <div className="flex flex-col items-center pt-1">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-md flex-shrink-0"
                      style={{ background:"#ffffff22", border:"2px solid #A78BFA" }}>
                      {h.icon}
                    </div>
                    {i < history.length - 1 && (
                      <div className="w-0.5 flex-1 my-1" style={{ background:"#4C2E9E", minHeight:40 }} />
                    )}
                  </div>
                  {/* content */}
                  <div className="pb-8">
                    <p className="text-xs font-black text-purple-300 tracking-widest mb-1">{h.year}</p>
                    <p className="font-black text-white mb-1">{h.event}</p>
                    <p className="text-sm text-purple-200 leading-relaxed">{h.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <WaveDivider from="#2D1B69" to="#EEEAE4" />
        </section>

        {/* ════════════ COMMON GROUND ════════════ */}
        <section style={{ background:"#EEEAE4" }}>
          <div ref={groundRef}
            className="max-w-4xl mx-auto px-6 py-20 opacity-0 translate-y-8 transition-all duration-700">
            <Heading>Our Common Ground</Heading>
            <p className="text-center text-gray-500 mb-12 text-sm">ความชอบที่มีร่วมกัน ทำให้บ้านนี้อบอุ่น</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                { icon:"🐈", label:"แมว", who:"ยีนส์ · แบม · เชฟวี่", note:"บ้านนี้ต้องมีแมวอย่างน้อย 3 ตัว" },
                { icon:"🎬", label:"หนัง / ซีรีส์", who:"เอ็ม · เชฟวี่ · ภูกันต์", note:"โรงหนังคือบ้านหลังที่สอง" },
                { icon:"🎵", label:"เพลง", who:"ก๊าด · แบม · ปันปัน", note:"เปิดเพลงได้ตลอด 24 ชม." },
                { icon:"🎮", label:"เกม / บอร์ดเกม", who:"ภูกันต์ · มอธ", note:"Game night ทุกสัปดาห์" },
                { icon:"💪", label:"ออกกำลังกาย", who:"ก๊าด · มอธ · เชฟวี่", note:"ตี 6 gym แล้วเม้ามอยต่อ" },
                { icon:"😴", label:"นอน (อย่างจริงจัง)", who:"ภูกันต์ · ปันปัน · ทุกคน", note:"นอนได้ตลอดเวลา 55555" },
              ].map((item) => (
                <div key={item.label}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100 hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <p className="font-black text-purple-900 mb-1">{item.label}</p>
                  <p className="text-xs text-purple-400 mb-2 font-semibold">{item.who}</p>
                  <p className="text-xs text-gray-500">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════ BEYOND YWC ════════════ */}
        <section style={{ background:"#4C2E9E" }}>
          <WaveDivider from="#EEEAE4" to="#4C2E9E" />
          <div ref={beyondRef}
            className="max-w-3xl mx-auto px-6 py-24 text-center opacity-0 translate-y-8 transition-all duration-700">
            <div className="text-5xl mb-6">🏡</div>
            <h2 className="text-3xl font-black text-white mb-4">Beyond YWC</h2>
            <p className="text-purple-200 leading-relaxed mb-10">
              ต่างสาขา ต่างพื้นที่ ต่างความชอบ — แต่เราเชื่อว่าความทรงจำที่ดีในค่ายจะทำให้เรายังคุย
              ยังเม้ามอย ยังซัปพอร์ตกัน แม้จะแยกย้ายกันไปแล้ว 🤝
            </p>

            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {members.map((m, i) => (
                <div key={m.name}
                  className="rounded-full px-4 py-2 font-bold text-sm flex items-center gap-2 float"
                  style={{ background:"#ffffff22", color:"#EDE9FE",
                    border:"1.5px solid #ffffff33", animationDelay:`${i * 0.2}s` }}>
                  {m.emoji} {m.name}
                </div>
              ))}
            </div>

            <p className="text-6xl font-black"
              style={{ fontFamily:"var(--font-noto-kr), sans-serif", color:"#C4B5FD" }}>
              한글 🏡
            </p>
          </div>

          {/* Rainbow bottom bar */}
          <div className="w-full h-4 flex">
            {["#FF6B6B","#FF9F43","#FECA57","#1DD1A1","#0ABDE3","#5F27CD","#FF9FF3"].map(c => (
              <div key={c} className="flex-1" style={{ background: c }} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
