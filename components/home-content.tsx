"use client";

import { useState, type ReactNode } from "react";
import { Language, LanguageSwitcher } from "@/components/language-switcher";

type IconProps = { size?: number; className?: string };

function Icon({ children, size = 24, className }: IconProps & { children: ReactNode }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>{children}</svg>;
}

const ArrowRight = (props: IconProps) => <Icon {...props}><path d="M5 12h14m-7-7 7 7-7 7" /></Icon>;
const BookOpen = (props: IconProps) => <Icon {...props}><path d="M12 7v14m0-14a4 4 0 0 0-4-4H3v15h5a4 4 0 0 1 4 3m0-14a4 4 0 0 1 4-4h5v15h-5a4 4 0 0 0-4 3" /></Icon>;
const Brain = (props: IconProps) => <Icon {...props}><path d="M12 18V5a3 3 0 0 0-5.8-1A4 4 0 0 0 4 11a4 4 0 0 0 2 7.5A3 3 0 0 0 12 18Zm0-9a3 3 0 0 1 5.8-1A4 4 0 0 1 20 15a4 4 0 0 1-2 3.5A3 3 0 0 1 12 18" /></Icon>;
const CalendarDays = (props: IconProps) => <Icon {...props}><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M16 2v4M8 2v4M3 10h18m-13 4h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" /></Icon>;
const CheckCircle2 = (props: IconProps) => <Icon {...props}><circle cx="12" cy="12" r="10" /><path d="m8 12 2.5 2.5L16 9" /></Icon>;
const ClipboardList = (props: IconProps) => <Icon {...props}><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4.5h6a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1ZM9 10h6m-6 4h6m-6 4h3" /></Icon>;
const FileText = (props: IconProps) => <Icon {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8m-8 4h8" /></Icon>;
const GraduationCap = (props: IconProps) => <Icon {...props}><path d="m2 10 10-5 10 5-10 5-10-5Zm4 2v5c3.5 3 8.5 3 12 0v-5m4-2v6" /></Icon>;
const Languages = (props: IconProps) => <Icon {...props}><path d="m5 8 6 6m-7 0 6-6 2-3M2 5h12M7 2v3m8 19 5-12 5 12m-8-4h6" /></Icon>;
const PlayCircle = (props: IconProps) => <Icon {...props}><circle cx="12" cy="12" r="10" /><path d="m10 8 6 4-6 4z" /></Icon>;
const Target = (props: IconProps) => <Icon {...props}><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></Icon>;
const Trophy = (props: IconProps) => <Icon {...props}><path d="M8 21h8m-4-4v4m-5-17h10v5a5 5 0 0 1-10 0V4ZM8 6H3v2a5 5 0 0 0 5 5m8-7h5v2a5 5 0 0 1-5 5" /></Icon>;

const copy = {
  si: {
    nav: ["මුල් පිටුව", "O/L", "A/L", "Past Papers", "පුහුණුව"],
    badge: "සෑම සිසුවෙකුටම නොමිලේ අධ්‍යාපන සහාය",
    title: "විභාගයට සූදානම් වෙන්න.\nවිශ්වාසයෙන් ඉදිරියට යන්න.",
    subtitle: "O/L සහ A/L සිසුන්ට Past Papers, Online MCQ, පාඩම් සටහන් සහ අධ්‍යයන සැලසුම් — එකම තැනකින්.",
    start: "ඉගෙනීම ආරම්භ කරන්න", explore: "විෂයයන් බලන්න", ol: "සාමාන්‍ය පෙළ", al: "උසස් පෙළ",
    olsub: "10 සහ 11 ශ්‍රේණි", alsub: "12 සහ 13 ශ්‍රේණි", subjects: "ඔබේ ඉලක්කයට ගැළපෙන මෙවලම්",
    subline: "විභාගයට සූදානම් වීමට අවශ්‍ය දේ එකම තැනකින්.",
    features: ["Past Papers", "Online MCQ", "පාඩම් සටහන්", "අධ්‍යයන සැලසුම", "Video Lessons", "ප්‍රගති වාර්තාව"],
    descriptions: ["අවුරුද්ද, විෂයය සහ මාධ්‍යය අනුව සොයන්න.", "කාලය සීමා කළ ප්‍රශ්න පත්‍ර පුහුණුව.", "විෂයය සහ පාඩම අනුව සටහන් කියවන්න.", "දිනපතා ඉගෙනුම් ඉලක්ක සකස් කරන්න.", "මාතෘකා අනුව වීඩියෝ පාඩම් බලන්න.", "ඔබේ පුහුණුව සහ ලකුණු නිරීක්ෂණය කරන්න."],
    how: "ආරම්භ කිරීම පහසුයි", steps: ["ඔබේ විභාගය තෝරන්න", "විෂයය සහ පාඩම තෝරන්න", "පුහුණු වී ඔබේ ප්‍රගතිය බලන්න"],
    free: "සම්පූර්ණයෙන්ම නොමිලේ", footer: "සිසුන්ට ඉගෙනීමට, පුහුණු වීමට සහ තමන්ගේ හැකියාව විශ්වාසයෙන් පෙන්වීමට උදව් කරමු."
  },
  ta: {
    nav: ["முகப்பு", "O/L", "A/L", "கடந்தகால வினாத்தாள்கள்", "பயிற்சி"],
    badge: "ஒவ்வொரு மாணவருக்கும் இலவச கல்வி ஆதரவு",
    title: "தேர்வுக்குத் தயாராகுங்கள்.\nநம்பிக்கையுடன் முன்னேறுங்கள்.",
    subtitle: "O/L மற்றும் A/L மாணவர்களுக்கு கடந்தகால வினாத்தாள்கள், இணையவழி வினாடி வினா, குறிப்புகள் மற்றும் படிப்புத் திட்டங்கள் — ஒரே இடத்தில்.",
    start: "கற்றலைத் தொடங்குங்கள்", explore: "பாடங்களைப் பாருங்கள்", ol: "சாதாரண தரம்", al: "உயர்தரம்",
    olsub: "தரம் 10 மற்றும் 11", alsub: "தரம் 12 மற்றும் 13", subjects: "உங்கள் இலக்குக்கான கற்றல் கருவிகள்",
    subline: "தேர்வுக்குத் தயாராக தேவையான அனைத்தும் ஒரே இடத்தில்.",
    features: ["கடந்தகால வினாத்தாள்கள்", "இணையவழி MCQ", "பாடக் குறிப்புகள்", "படிப்புத் திட்டம்", "காணொளிப் பாடங்கள்", "முன்னேற்ற அறிக்கை"],
    descriptions: ["ஆண்டு, பாடம் மற்றும் மொழி அடிப்படையில் தேடுங்கள்.", "நேரக்கட்டுப்பாட்டுடன் வினாத்தாள்களைப் பயிற்சி செய்யுங்கள்.", "பாடம் மற்றும் தலைப்பு அடிப்படையில் குறிப்புகளைப் படியுங்கள்.", "தினசரி கற்றல் இலக்குகளை அமைக்கவும்.", "தலைப்புகளின்படி காணொளிப் பாடங்களைப் பாருங்கள்.", "உங்கள் பயிற்சியையும் மதிப்பெண்களையும் கண்காணியுங்கள்."],
    how: "தொடங்குவது எளிது", steps: ["உங்கள் தேர்வைத் தேர்ந்தெடுக்கவும்", "பாடத்தையும் தலைப்பையும் தேர்ந்தெடுக்கவும்", "பயிற்சி செய்து முன்னேற்றத்தைப் பாருங்கள்"],
    free: "முற்றிலும் இலவசம்", footer: "மாணவர்கள் கற்கவும் பயிற்சி செய்யவும் தங்கள் திறனை நம்பிக்கையுடன் வெளிப்படுத்தவும் உதவுகிறோம்."
  },
  en: {
    nav: ["Home", "O/L", "A/L", "Past Papers", "Practice"],
    badge: "Free learning support for every student",
    title: "Prepare for your exams.\nMove forward with confidence.",
    subtitle: "Past papers, online MCQs, study notes and study plans for Sri Lankan O/L and A/L students — all in one place.",
    start: "Start learning", explore: "Explore subjects", ol: "Ordinary Level", al: "Advanced Level",
    olsub: "Grades 10 and 11", alsub: "Grades 12 and 13", subjects: "Tools to help you reach your goals",
    subline: "Everything you need to prepare for your exams in one place.",
    features: ["Past Papers", "Online MCQs", "Study Notes", "Study Planner", "Video Lessons", "Progress Reports"],
    descriptions: ["Find papers by year, subject and language.", "Practise with timed online question papers.", "Read notes organised by subject and topic.", "Set daily learning goals and build a routine.", "Watch video lessons organised by topic.", "Track your practice and performance over time."],
    how: "Getting started is easy", steps: ["Choose your exam", "Select a subject and topic", "Practise and track your progress"],
    free: "100% free to use", footer: "Helping students learn, practise and show what they can achieve with confidence."
  }
} as const;

const featureIcons = [FileText, ClipboardList, BookOpen, CalendarDays, PlayCircle, Trophy];

export function HomeContent() {
  const [language, setLanguage] = useState<Language>("si");
  const t = copy[language];
  return (
    <main>
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-2.5" aria-label="PassMate home">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-700 text-white shadow-lg shadow-blue-700/20"><GraduationCap size={23}/></span>
            <span className="text-xl font-black tracking-tight text-slate-950">PassMate<span className="text-blue-700">.lk</span></span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
            {t.nav.map((item, i) => <a key={item} href={i === 1 ? "#ol" : i === 2 ? "#al" : i === 3 ? "#features" : i === 4 ? "#features" : "#home"} className="transition hover:text-blue-700">{item}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <div className="hidden sm:block"><LanguageSwitcher onChange={setLanguage}/></div>
            <a href="#start" className="rounded-full bg-blue-700 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-700/20 transition hover:bg-blue-800">{t.start}</a>
          </div>
        </div>
        <div className="border-t border-slate-100 px-4 py-2 sm:hidden"><LanguageSwitcher onChange={setLanguage}/></div>
      </header>

      <section id="home" className="relative isolate overflow-hidden bg-[#f5f8ff]">
        <div className="absolute -right-28 -top-24 -z-10 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl"/>
        <div className="absolute -bottom-40 -left-24 -z-10 h-96 w-96 rounded-full bg-emerald-100/60 blur-3xl"/>
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.08fr_.92fr] lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3.5 py-2 text-xs font-bold text-blue-800 shadow-sm"><span className="h-2 w-2 rounded-full bg-emerald-500"/>{t.badge}</div>
            <h1 className="mt-7 whitespace-pre-line text-4xl font-black leading-[1.15] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.65rem]">{t.title}</h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">{t.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#start" className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-blue-800">{t.start}<ArrowRight size={17}/></a>
              <a href="#features" className="rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:text-blue-700">{t.explore}</a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-slate-500"><span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-emerald-600"/>{t.free}</span><span className="flex items-center gap-2"><Languages size={17} className="text-blue-700"/>සිංහල · தமிழ் · English</span></div>
          </div>
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-blue-200/70 to-emerald-100/80 blur-xl"/>
            <div className="relative rounded-[2rem] border border-white bg-white p-4 shadow-2xl shadow-blue-900/10 sm:p-6">
              <div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">PassMate learning</p><h2 className="mt-1 text-xl font-black text-slate-900">Your study space</h2></div><span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">Free</span></div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-blue-50 p-4"><BookOpen className="text-blue-700" size={23}/><p className="mt-3 text-sm font-bold text-slate-900">Past Papers</p><p className="mt-1 text-xs text-slate-500">Find and practise</p></div>
                <div className="rounded-2xl bg-emerald-50 p-4"><ClipboardList className="text-emerald-700" size={23}/><p className="mt-3 text-sm font-bold text-slate-900">Mock Exams</p><p className="mt-1 text-xs text-slate-500">Test your knowledge</p></div>
                <div className="rounded-2xl bg-violet-50 p-4"><Brain className="text-violet-700" size={23}/><p className="mt-3 text-sm font-bold text-slate-900">Study Help</p><p className="mt-1 text-xs text-slate-500">Learn step by step</p></div>
                <div className="rounded-2xl bg-amber-50 p-4"><Target className="text-amber-700" size={23}/><p className="mt-3 text-sm font-bold text-slate-900">Your Goals</p><p className="mt-1 text-xs text-slate-500">Stay on track</p></div>
              </div>
              <div className="mt-4 rounded-2xl bg-slate-950 p-5 text-white"><div className="flex items-center justify-between"><div><p className="text-xs font-semibold text-blue-200">A little progress every day</p><p className="mt-1 text-lg font-extrabold">You can do this!</p></div><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10"><Trophy size={22}/></div></div><div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15"><div className="h-full w-2/3 rounded-full bg-emerald-400"/></div><p className="mt-2 text-right text-[11px] text-slate-300">Illustrative preview</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="start" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center"><p className="text-xs font-black uppercase tracking-[.2em] text-blue-700">Choose your path</p><h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Start with your exam</h2><p className="mt-3 text-slate-600">Select your level to find relevant learning resources.</p></div>
        <div className="mt-9 grid gap-5 md:grid-cols-2">
          <a id="ol" href="#features" className="group rounded-[1.75rem] border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/5 sm:p-9"><div className="flex items-center justify-between"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-700 text-white"><GraduationCap size={29}/></span><ArrowRight className="text-blue-700 transition group-hover:translate-x-1"/></div><h3 className="mt-6 text-2xl font-black text-slate-950">O/L – {t.ol}</h3><p className="mt-2 text-sm font-semibold text-blue-800">{t.olsub}</p><p className="mt-4 max-w-sm text-sm leading-6 text-slate-600">Explore subjects, past papers, model papers and practice questions for your O/L exam.</p></a>
          <a id="al" href="#features" className="group rounded-[1.75rem] border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-900/5 sm:p-9"><div className="flex items-center justify-between"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-700 text-white"><BookOpen size={28}/></span><ArrowRight className="text-emerald-700 transition group-hover:translate-x-1"/></div><h3 className="mt-6 text-2xl font-black text-slate-950">A/L – {t.al}</h3><p className="mt-2 text-sm font-semibold text-emerald-800">{t.alsub}</p><p className="mt-4 max-w-sm text-sm leading-6 text-slate-600">Explore streams, subjects, past papers, model papers and exam practice resources.</p></a>
        </div>
      </section>

      <section id="features" className="bg-slate-50 py-16 sm:py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="max-w-2xl"><p className="text-xs font-black uppercase tracking-[.2em] text-blue-700">Learning toolkit</p><h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">{t.subjects}</h2><p className="mt-3 text-slate-600">{t.subline}</p></div><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{t.features.map((feature, i) => { const Icon = featureIcons[i]; return <div key={feature} className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Icon size={22}/></span><h3 className="mt-4 font-extrabold text-slate-900">{feature}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{t.descriptions[i]}</p></div>; })}</div></div></section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"><div className="rounded-[2rem] bg-slate-950 px-6 py-12 text-white sm:px-10"><div className="mx-auto max-w-3xl text-center"><p className="text-xs font-black uppercase tracking-[.2em] text-emerald-300">Simple steps</p><h2 className="mt-3 text-3xl font-black">{t.how}</h2><div className="mt-9 grid gap-7 text-left sm:grid-cols-3">{t.steps.map((step, i) => <div key={step} className="flex gap-3 sm:block"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 font-black">{i+1}</span><p className="pt-2 text-sm font-bold leading-6 text-slate-100 sm:mt-3">{step}</p></div>)}</div></div></div></section>

      <footer className="border-t border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8"><div><p className="font-black text-slate-900">PassMate<span className="text-blue-700">.lk</span></p><p className="mt-1 max-w-lg">{t.footer}</p></div><p>© {new Date().getFullYear()} PassMate.lk · Made for Sri Lankan students</p></div></footer>
    </main>
  );
}
