import { Badge } from "@/components/ui/badge";
import { ThemeSwitcher } from "@/components/theme-switcher";

// Identity placeholder. The product catalog, search, and inquiry flow are
// Phase 1. This route deliberately performs no Supabase call, so it stays
// statically renderable and the production build needs no environment
// variables.
//
// Copy is Bahasa Indonesia, the default site language. Bilingual routing
// (ID | EN) and the language selector are Phase 1; strings are inline here
// rather than extracted, because a translation layer with one locale and one
// page would be scaffolding without a consumer.
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="w-full border-b">
        <div className="mx-auto w-full max-w-5xl flex items-center justify-between gap-4 px-5 py-4">
          <span className="font-semibold tracking-tight">Gudang Kimia</span>
          <ThemeSwitcher />
        </div>
      </header>

      <main className="flex-1 w-full">
        <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:py-24">
          <div className="max-w-2xl flex flex-col gap-6">
            <Badge variant="outline" className="w-fit font-normal">
              Katalog dalam persiapan
            </Badge>

            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              Gudang Kimia
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground">
              Penyedia bahan kimia dan material industri untuk perusahaan, tim
              pengadaan, dan operasional industri di seluruh Pulau Jawa.
            </p>

            <div className="border-t pt-6">
              <p className="text-sm text-muted-foreground">
                Katalog produk online kami sedang dalam persiapan. Untuk
                pertanyaan mengenai ketersediaan produk, spesifikasi teknis,
                atau penawaran harga, silakan hubungi kami secara langsung.
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full border-t">
        <div className="mx-auto w-full max-w-5xl px-5 py-6">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Gudang Kimia
          </p>
        </div>
      </footer>
    </div>
  );
}
