import Link from "next/link";

const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61596342392834";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#faf5ec]">
      {/* Decorative blurred shapes */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#d9b779]/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#6b8f4e]/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">
        {/* Text */}
        <div className="text-center lg:text-left">
          <span className="inline-block rounded-full border border-[#c9a45c]/50 bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#8a6a2f] sm:text-sm">
            Eco-Friendly • Unique • Made with Love
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-[#3b2f1c] sm:text-5xl lg:text-6xl">
            Turning Natural Fibers into{" "}
            <span className="text-[#b8863b]">Beautiful Creations</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base text-[#6b5a3e] sm:text-lg lg:mx-0">
            Discover handcrafted jute products made by hand with care. Every
            piece is sustainable, one of a kind, and designed to bring a warm,
            natural touch to your home and lifestyle.
          </p>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href="/products"
              className="w-full rounded-full bg-[#b8863b] px-8 py-3 text-center font-semibold text-white shadow-lg shadow-[#b8863b]/30 transition hover:-translate-y-0.5 hover:bg-[#9c6f2c] sm:w-auto"
            >
              Shop Collection
            </Link>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-full border-2 border-[#b8863b] px-8 py-3 text-center font-semibold text-[#8a6a2f] transition hover:bg-[#b8863b] hover:text-white sm:w-auto"
            >
              Order via Facebook
            </a>
          </div>

          {/* Trust points */}
          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#e6d6b3] pt-6 text-center lg:text-left">
            {[
              { title: "100%", text: "Handmade" },
              { title: "Eco", text: "Friendly" },
              { title: "Unique", text: "Designs" },
            ].map((item) => (
              <div key={item.text}>
                <p className="text-xl font-bold text-[#3b2f1c] sm:text-2xl">
                  {item.title}
                </p>
                <p className="text-xs text-[#6b5a3e] sm:text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Image area */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-[#d9b779]/50" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-4 border-white bg-gradient-to-br from-[#e8d3a3] to-[#c9a45c] shadow-xl">
            {/* Replace with your product photo:
            <Image src="/hero.jpg" alt="Handmade jute bag" fill priority className="object-cover" />
            */}
            <div className="flex h-full items-center justify-center p-6 text-center text-lg font-semibold text-white/90">
              Add your best jute product photo here
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-5 left-4 rounded-2xl bg-white px-5 py-3 shadow-lg sm:left-8">
            <p className="text-sm font-bold text-[#3b2f1c]">Craftora</p>
            <p className="text-xs text-[#6b5a3e]">Handmade Jute Creations</p>
          </div>
        </div>
      </div>
    </section>
  );
}