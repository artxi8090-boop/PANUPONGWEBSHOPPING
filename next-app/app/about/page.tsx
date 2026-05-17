import Link from "next/link";
import { User, Phone, Mail, MapPin, Briefcase, Code, Palette, ArrowLeft, ExternalLink, Github, Linkedin } from "lucide-react";

/**
 * About Page - หน้าเกี่ยวกับเรา/ผู้พัฒนา
 *
 * Modern Dark Neon Theme สำหรับเว็บรับออกแบบงาน
 * ออกแบบด้วย Next.js App Router + Tailwind CSS + TypeScript
 */

// ============================================
// ข้อมูลผู้พัฒนา (Hardcoded - พร้อมทำ i18n ต่อ)
// ============================================
const CREATOR = {
  name: "PANUPONG KAMMUANGJAI",
  nameTH: "พนุพงศ์ คำม่วงใจ",
  role: "Founder & Lead Designer / Full-Stack Developer",
  roleTH: "ผู้ก่อตั้ง / หัวหน้าฝ่ายออกแบบ / นักพัฒนาเว็บ",
  phone: "+66 98 502 8706",
  phoneLink: "+66985028706",
  email: "artxi8390@gmail.com",
  location: "Thailand",
  avatar: "/api/placeholder/200/200",
  bio: "นักออกแบบและนักพัฒนาเว็บรุ่นใหม่ไฟแรง เชี่ยวชาญด้านการออกแบบ UI/UX, Web Development และ Graphic Design พร้อมส่งมอบงานคุณภาพระดับพรีเมียมให้กับทุกโปรเจกต์",
  bioEN: "A passionate designer and web developer specializing in UI/UX design, web development, and graphic design. Committed to delivering premium-quality work for every project.",
  skills: ["UI/UX Design", "Web Development", "Graphic Design", "React/Next.js", "Tailwind CSS", "TypeScript"],
  experience: "3+ ปี",
  projects: "50+ โปรเจกต์",
  clients: "30+ ลูกค้า",
};

// ============================================
// Services Section Data
// ============================================
const SERVICES = [
  {
    icon: Palette,
    title: "UI/UX Design",
    titleTH: "ออกแบบ UI/UX",
    description: "ออกแบบประสบการณ์ผู้ใช้ที่สวยงาม ใช้งานง่าย และตอบโจทย์ธุรกิจ",
    color: "neon-purple",
  },
  {
    icon: Code,
    title: "Web Development",
    titleTH: "พัฒนาเว็บไซต์",
    description: "พัฒนาเว็บไซต์ด้วยเทคโนโลยีล่าสุด รวดเร็ว ปลอดภัย และรองรับทุกอุปกรณ์",
    color: "neon-cyan",
  },
  {
    icon: Briefcase,
    title: "Graphic Design",
    titleTH: "ออกแบบกราฟิก",
    description: "ออกแบบโลโก้ แบนเนอร์ สื่อโฆษณา และงานกราฟิกทุกประเภท",
    color: "neon-green",
  },
];

// ============================================
// Contact Badges Data
// ============================================
const CONTACT_BADGES = [
  {
    icon: Phone,
    label: "โทรศัพท์",
    value: CREATOR.phone,
    href: `tel:${CREATOR.phoneLink}`,
    color: "neon-green",
    hoverShadow: "hover:shadow-neon-green",
    hoverBorder: "hover:border-neon-green",
    hoverText: "hover:text-neon-green",
  },
  {
    icon: Mail,
    label: "อีเมล",
    value: CREATOR.email,
    href: `mailto:${CREATOR.email}`,
    color: "neon-cyan",
    hoverShadow: "hover:shadow-neon-cyan",
    hoverBorder: "hover:border-neon-cyan",
    hoverText: "hover:text-neon-cyan",
  },
  {
    icon: MapPin,
    label: "สถานที่",
    value: CREATOR.location,
    href: "#",
    color: "neon-purple",
    hoverShadow: "hover:shadow-neon-purple",
    hoverBorder: "hover:border-neon-purple",
    hoverText: "hover:text-neon-purple",
  },
];

// ============================================
// Components
// ============================================

/**
 * Navigation Bar Component
 */
function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-bg/80 backdrop-blur-md border-b border-dark-border">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold gradient-text hover:opacity-80 transition-opacity">
          Panupong Design
        </Link>
        <div className="flex gap-6">
          <Link href="/" className="text-zinc-400 hover:text-neon-green transition-colors text-sm">
            หน้าแรก
          </Link>
          <Link href="/about" className="text-neon-green font-medium text-sm">
            เกี่ยวกับเรา
          </Link>
        </div>
      </div>
    </nav>
  );
}

/**
 * Hero Section Component
 */
function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Background glow effect */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-neon-green/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 left-1/4 w-64 h-64 bg-neon-purple/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-dark-card border border-dark-border rounded-full mb-8">
          <span className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />
          <span className="text-sm text-zinc-400">เปิดรับงานออกแบบ</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          <span className="text-zinc-100">สร้างสรรค์ไอเดีย</span>
          <br />
          <span className="gradient-text">ให้กลายเป็นงานดีไซน์</span>
          <br />
          <span className="text-zinc-100">ระดับคุณภาพ</span>
        </h1>

        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          เราคือทีมออกแบบและพัฒนามืออาชีพ ที่พร้อมเปลี่ยนไอเดียของคุณ
          ให้กลายเป็นผลงานดิจิทัลที่สวยงาม ใช้งานจริงได้ และตอบโจทย์ธุรกิจ
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={`mailto:${CREATOR.email}`}
            className="group inline-flex items-center gap-2 px-6 py-3 bg-neon-green text-dark-bg font-semibold rounded-lg hover:shadow-neon-green transition-all duration-300 hover:-translate-y-1"
          >
            <Mail className="w-4 h-4" />
            <span>ติดต่อเรา</span>
            <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-600 text-zinc-300 font-semibold rounded-lg hover:border-neon-cyan hover:text-neon-cyan hover:shadow-neon-cyan transition-all duration-300 hover:-translate-y-1"
          >
            <Briefcase className="w-4 h-4" />
            <span>บริการของเรา</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/**
 * Creator Profile Card Component
 */
function CreatorProfileCard() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-dark-card border border-dark-border rounded-2xl p-8 md:p-12 relative overflow-hidden group hover:border-neon-green/50 transition-all duration-500">
          {/* Glow effect on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-neon-green/5 via-transparent to-neon-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="relative z-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-10">
              {/* Avatar */}
              <div className="relative">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl bg-gradient-to-br from-neon-green via-neon-cyan to-neon-purple p-1">
                  <div className="w-full h-full rounded-2xl bg-dark-card flex items-center justify-center">
                    <User className="w-16 h-16 md:w-20 md:h-20 text-zinc-400" />
                  </div>
                </div>
                {/* Status indicator */}
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-neon-green rounded-full flex items-center justify-center border-4 border-dark-card">
                  <span className="text-xs text-dark-bg font-bold">✓</span>
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold text-zinc-100 mb-2">
                  {CREATOR.name}
                </h2>
                <p className="text-neon-green font-medium mb-4">{CREATOR.role}</p>
                <p className="text-zinc-400 leading-relaxed max-w-xl">
                  {CREATOR.bio}
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-10">
              {[
                { label: "ประสบการณ์", value: CREATOR.experience, icon: Briefcase },
                { label: "โปรเจกต์", value: CREATOR.projects, icon: Code },
                { label: "ลูกค้า", value: CREATOR.clients, icon: User },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-dark-bg/50 border border-dark-border rounded-xl p-4 text-center hover:border-neon-cyan/50 transition-all duration-300"
                >
                  <stat.icon className="w-5 h-5 text-neon-cyan mx-auto mb-2" />
                  <div className="text-xl md:text-2xl font-bold text-zinc-100">{stat.value}</div>
                  <div className="text-xs text-zinc-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className="mb-10">
              <h3 className="text-lg font-semibold text-zinc-100 mb-4">ทักษะและความสามารถ</h3>
              <div className="flex flex-wrap gap-2">
                {CREATOR.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-dark-bg border border-dark-border rounded-full text-sm text-zinc-300 hover:border-neon-green hover:text-neon-green transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <a
                href="#"
                className="inline-flex items-center gap-2 px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-zinc-400 hover:border-neon-purple hover:text-neon-purple hover:shadow-neon-purple transition-all duration-300 hover:-translate-y-1"
              >
                <Github className="w-4 h-4" />
                <span className="text-sm">GitHub</span>
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-zinc-400 hover:border-neon-cyan hover:text-neon-cyan hover:shadow-neon-cyan transition-all duration-300 hover:-translate-y-1"
              >
                <Linkedin className="w-4 h-4" />
                <span className="text-sm">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Services Section Component
 */
function ServicesSection() {
  return (
    <section id="services" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-4">
            บริการ<span className="text-neon-green">ของเรา</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
            เราให้บริการออกแบบและพัฒนาครบวงจร ตั้งแต่คอนเซปต์จนถึงส่งมอบงาน
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <div
              key={index}
              className="group bg-dark-card border border-dark-border rounded-2xl p-8 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden"
            >
              {/* Hover glow */}
              <div className={`absolute inset-0 bg-gradient-to-br from-${service.color}/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-xl bg-dark-bg border border-dark-border flex items-center justify-center mb-6 group-hover:border-${service.color} group-hover:shadow-neon-${service.color.split("-")[1]} transition-all duration-500`}>
                  <service.icon className={`w-6 h-6 text-${service.color}`} />
                </div>

                <h3 className="text-xl font-bold text-zinc-100 mb-3">{service.titleTH}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Interactive Contact Badges Component
 */
function ContactBadges() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-4">
            ติดต่อ<span className="text-neon-cyan">เรา</span>
          </h2>
          <p className="text-zinc-400">พร้อมให้คำปรึกษาและรับฟังไอเดียของคุณ</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {CONTACT_BADGES.map((badge, index) => (
            <a
              key={index}
              href={badge.href}
              className={`group relative bg-dark-card border border-dark-border rounded-2xl p-6 text-center hover:-translate-y-2 ${badge.hoverShadow} ${badge.hoverBorder} transition-all duration-500`}
            >
              {/* Glow background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-transparent group-hover:bg-gradient-to-br group-hover:from-neon-green/5 group-hover:to-neon-cyan/5 transition-all duration-500 rounded-2xl" />

              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-full bg-dark-bg border border-dark-border flex items-center justify-center mx-auto mb-4 group-hover:border-${badge.color.split("-")[1]} transition-all duration-500`}>
                  <badge.icon className={`w-7 h-7 text-zinc-400 group-hover:text-${badge.color} transition-colors duration-500`} />
                </div>

                <h3 className="text-lg font-semibold text-zinc-100 mb-2">{badge.label}</h3>
                <p className={`text-sm text-zinc-400 group-hover:${badge.hoverText} transition-colors duration-500 break-all`}>
                  {badge.value}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Footer Component
 */
function Footer() {
  return (
    <footer className="border-t border-dark-border py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-zinc-500 text-sm">
          © {new Date().getFullYear()} <span className="text-neon-green">Panupong Design</span>. All rights reserved.
        </p>
        <div className="flex gap-6">
          <Link href="/" className="text-zinc-500 hover:text-neon-green text-sm transition-colors">
            หน้าแรก
          </Link>
          <Link href="/about" className="text-zinc-500 hover:text-neon-green text-sm transition-colors">
            เกี่ยวกับเรา
          </Link>
          <a href={`mailto:${CREATOR.email}`} className="text-zinc-500 hover:text-neon-green text-sm transition-colors">
            ติดต่อ
          </a>
        </div>
      </div>
    </footer>
  );
}

// ============================================
// Main Page Component
// ============================================
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-dark-bg bg-grid text-zinc-100">
      <Navbar />
      <HeroSection />
      <CreatorProfileCard />
      <ServicesSection />
      <ContactBadges />
      <Footer />
    </main>
  );
}
