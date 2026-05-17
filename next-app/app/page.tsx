import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-dark-bg bg-grid text-zinc-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-bg/80 backdrop-blur-md border-b border-dark-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold gradient-text">Panupong Design</h1>
          <div className="flex gap-6">
            <Link href="/" className="text-zinc-400 hover:text-neon-green transition-colors">
              หน้าแรก
            </Link>
            <Link href="/about" className="text-zinc-400 hover:text-neon-green transition-colors">
              เกี่ยวกับเรา
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <div className="animate-float">
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">Panupong Design</span>
          </h2>
        </div>
        <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mb-8">
          รับออกแบบงานระดับคุณภาพ<br />
          <span className="text-neon-green">สร้างสรรค์ไอเดีย</span> ให้กลายเป็นผลงานจริง
        </p>
        <div className="flex gap-4">
          <Link
            href="/about"
            className="px-8 py-3 bg-neon-green text-dark-bg font-semibold rounded-lg hover:shadow-neon-green transition-all duration-300 hover:-translate-y-1"
          >
            เกี่ยวกับเรา
          </Link>
          <a
            href="mailto:artxi8390@gmail.com"
            className="px-8 py-3 border border-neon-cyan text-neon-cyan font-semibold rounded-lg hover:shadow-neon-cyan transition-all duration-300 hover:-translate-y-1"
          >
            ติดต่อเรา
          </a>
        </div>
      </section>
    </main>
  );
}
