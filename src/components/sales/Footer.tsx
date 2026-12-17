import { BRAND } from "@/config";

export default function Footer() {
  return (
    <footer className="mt-[50px] bg-caramel px-4 py-[22px] text-center font-body text-[12px] tracking-[0.6px] text-cream/90">
      © 2026, {BRAND} · <a href="#" className="hover:underline">Política de Privacidade</a>
    </footer>
  );
}
