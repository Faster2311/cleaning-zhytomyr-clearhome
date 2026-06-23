import { business } from "../data/content";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="container-px py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-bold text-white">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white text-sm">CH</span>
          {business.name}
        </div>
        <p className="text-sm">Чисто там, де ми були</p>
        <p className="text-sm">© 2026 {business.fullName}, {business.city}</p>
      </div>
    </footer>
  );
}
