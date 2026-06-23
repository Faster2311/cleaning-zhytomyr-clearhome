import { useState } from "react";
import { business } from "../data/content";

const RATE_KEY = "ch_lead_submits";
const MAX_SUBMITS = 3;
const WINDOW_MS = 10 * 60 * 1000;

function sanitize(value) {
  return value.replace(/[<>"'`]/g, "").trim().slice(0, 300);
}

function checkRateLimit() {
  const raw = sessionStorage.getItem(RATE_KEY);
  const now = Date.now();
  const timestamps = raw ? JSON.parse(raw).filter((t) => now - t < WINDOW_MS) : [];
  if (timestamps.length >= MAX_SUBMITS) return false;
  timestamps.push(now);
  sessionStorage.setItem(RATE_KEY, JSON.stringify(timestamps));
  return true;
}

const SERVICE_OPTIONS = [
  "Прибирання квартири",
  "Прибирання після ремонту",
  "Мийка вікон",
  "Хімчистка дивану",
  "Офісне прибирання",
];

export default function LeadForm() {
  const [form, setForm] = useState({ name: "", phone: "", service: SERVICE_OPTIONS[0], company: "" });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (form.company) {
      setStatus("sent");
      return;
    }

    const name = sanitize(form.name);
    const phone = sanitize(form.phone);

    if (name.length < 2) {
      setError("Вкажіть, будь ласка, ваше ім'я.");
      return;
    }
    if (!/^[\d+()\s-]{7,20}$/.test(phone)) {
      setError("Перевірте номер телефону.");
      return;
    }
    if (!checkRateLimit()) {
      setError("Забагато спроб. Спробуйте, будь ласка, трохи пізніше або зателефонуйте нам.");
      return;
    }

    setStatus("sent");
  };

  if (status === "sent") {
    return (
      <div className="rounded-2xl bg-white p-8 text-center">
        <div className="text-3xl">✅</div>
        <h3 className="mt-3 text-xl font-bold text-ink">Дякуємо, заявку отримано!</h3>
        <p className="mt-2 text-ink/65">Зв'яжемось протягом 15 хвилин. Або одразу напишіть у Viber — буде швидше.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl bg-white p-6 lg:p-8 space-y-4" noValidate>
      <div>
        <label className="block text-sm font-semibold text-ink/80 mb-1.5">Ваше ім'я</label>
        <input
          name="name"
          value={form.name}
          onChange={onChange}
          maxLength={60}
          className="w-full rounded-xl border border-black/10 px-4 py-3 text-base min-h-[44px] focus:border-primary focus:outline-none"
          placeholder="Олена"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-ink/80 mb-1.5">Телефон</label>
        <input
          name="phone"
          type="tel"
          value={form.phone}
          onChange={onChange}
          maxLength={20}
          className="w-full rounded-xl border border-black/10 px-4 py-3 text-base min-h-[44px] focus:border-primary focus:outline-none"
          placeholder="+380 63 123 45 67"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-ink/80 mb-1.5">Послуга</label>
        <select
          name="service"
          value={form.service}
          onChange={onChange}
          className="w-full rounded-xl border border-black/10 px-4 py-3 text-base min-h-[44px] focus:border-primary focus:outline-none"
        >
          {SERVICE_OPTIONS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <input
        type="text"
        name="company"
        value={form.company}
        onChange={onChange}
        tabIndex={-1}
        autoComplete="off"
        className="absolute left-[-9999px] opacity-0"
        aria-hidden="true"
      />

      {error && <p className="text-sm text-accent">{error}</p>}

      <button
        type="submit"
        className="w-full rounded-full bg-accent px-6 py-3.5 text-base font-semibold text-white min-h-[44px] hover:bg-red-600 transition-colors"
      >
        Отримати знижку 20%
      </button>
      <p className="text-xs text-ink/45 text-center">
        Або напишіть напряму: <a href={business.viberHref} className="underline">Viber</a> ·{" "}
        <a href={business.telegramHref} className="underline">Telegram</a>
      </p>
    </form>
  );
}
