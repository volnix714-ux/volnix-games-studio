import { useState } from "react";
import { motion } from "framer-motion";
import {
  Gamepad2,
  Sparkles,
  Rocket,
  Palette,
  MonitorPlay,
  Lightbulb,
  Heart,
  Zap,
  Crown,
  Mail,
  Send,
  CheckCircle2,
  Star,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { ABOUT_IMG, GAME_IMGS, HERO_IMG } from "@/i18n/translations";
import { cn } from "@/lib/utils";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.55, ease: "easeOut" as const },
  }),
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
      <Sparkles className="size-3.5" />
      {children}
    </span>
  );
}

export function Hero() {
  const { t, isRtl } = useLanguage();
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt=""
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0812]/70 via-[#0a0812]/55 to-[#0a0812]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.25),transparent_60%)]" />
      </div>

      {/* floating glow orbs */}
      <div className="pointer-events-none absolute -top-24 start-[10%] size-72 rounded-full bg-violet-600/25 blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute bottom-10 end-[8%] size-64 rounded-full bg-sky-500/20 blur-3xl animate-pulse" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 pb-24 pt-36 text-center sm:px-6 sm:pt-44">
        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
          <Eyebrow>{t.hero.badge}</Eyebrow>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className={cn(
            "mt-6 max-w-4xl text-4xl font-black leading-[1.15] text-white sm:text-6xl lg:text-7xl",
            isRtl ? "font-ar-display" : "font-display tracking-tight"
          )}
        >
          {t.hero.titleTop}{" "}
          <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-sky-300 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(168,85,247,0.45)]">
            {t.hero.titleAccent}
          </span>{" "}
          {t.hero.titleBottom}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-6 max-w-2xl text-base leading-relaxed text-violet-100/85 sm:text-lg"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#games"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-500 px-7 py-3.5 text-sm font-bold text-white shadow-[0_0_30px_rgba(168,85,247,0.5)] transition hover:shadow-[0_0_45px_rgba(168,85,247,0.8)] hover:brightness-110"
          >
            <Gamepad2 className="size-5 transition group-hover:rotate-12" />
            {t.hero.ctaGames}
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-sky-300/40 bg-sky-400/10 px-7 py-3.5 text-sm font-bold text-sky-100 backdrop-blur transition hover:bg-sky-400/20"
          >
            <Mail className="size-4" />
            {t.hero.ctaContact}
          </a>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={4}
          className="mt-16 grid w-full max-w-2xl grid-cols-3 gap-4"
        >
          {[
            { value: "10K+", label: t.hero.statPlayers },
            { value: "3+", label: t.hero.statGames },
            { value: "100%", label: t.hero.statPassion },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-white/10 bg-white/5 px-3 py-4 backdrop-blur-md"
            >
              <div className="bg-gradient-to-r from-violet-300 to-sky-200 bg-clip-text text-xl font-black text-transparent sm:text-2xl">
                {s.value}
              </div>
              <div className="mt-1 text-[11px] text-violet-100/70 sm:text-xs">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const gameIcons = [Rocket, Sparkles, Star];

export function Games() {
  const { t, isRtl } = useLanguage();
  return (
    <section id="games" className="relative scroll-mt-24 py-24">
      <div className="pointer-events-none absolute top-1/3 -start-32 size-96 rounded-full bg-violet-700/15 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col items-center text-center"
        >
          <Eyebrow>{t.games.eyebrow}</Eyebrow>
          <h2
            className={cn(
              "mt-5 text-3xl font-black text-white sm:text-5xl",
              isRtl ? "font-ar-display" : "font-display"
            )}
          >
            {t.games.title}
          </h2>
          <p className="mt-4 max-w-2xl text-violet-100/70">{t.games.subtitle}</p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-semibold text-amber-200">
            <span className="size-2 animate-pulse rounded-full bg-amber-300" />
            {t.games.statusNote}
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {t.games.items.map((game, i) => {
            const Icon = gameIcons[i] ?? Gamepad2;
            return (
              <motion.article
                key={game.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                custom={i}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-violet-400/50 hover:shadow-[0_20px_60px_-15px_rgba(139,92,246,0.55)]"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={GAME_IMGS[i]}
                    alt={game.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0812] via-transparent to-transparent" />
                  <span className="absolute top-4 start-4 inline-flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-sky-200 backdrop-blur">
                    <Icon className="size-3.5" />
                    {game.genre}
                  </span>
                  <span className="absolute top-4 end-4 rounded-full bg-gradient-to-r from-violet-600 to-blue-500 px-3 py-1 text-xs font-bold text-white shadow-lg">
                    {t.games.playNow}
                  </span>
                </div>
                <div className="p-6">
                  <h3
                    className={cn(
                      "text-xl font-bold text-white",
                      isRtl ? "font-ar-display" : "font-display"
                    )}
                  >
                    {game.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-violet-100/70">{game.desc}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {game.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1 text-xs text-violet-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const valueIcons = [Heart, Zap, Crown];

export function About() {
  const { t, isRtl } = useLanguage();
  return (
    <section id="about" className="relative scroll-mt-24 py-24">
      <div className="pointer-events-none absolute bottom-0 end-0 size-96 rounded-full bg-sky-600/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <Eyebrow>{t.about.eyebrow}</Eyebrow>
            <h2
              className={cn(
                "mt-5 text-3xl font-black text-white sm:text-5xl",
                isRtl ? "font-ar-display" : "font-display"
              )}
            >
              {t.about.title}
            </h2>
            {t.about.paragraphs.map((p, i) => (
              <p key={i} className="mt-5 leading-relaxed text-violet-100/75">
                {p}
              </p>
            ))}

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {t.about.values.map((v, i) => {
                const Icon = valueIcons[i] ?? Heart;
                return (
                  <div
                    key={v.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-sky-300/40 hover:bg-sky-400/[0.06]"
                  >
                    <Icon className="size-6 text-sky-300" />
                    <h3 className="mt-3 text-sm font-bold text-white">{v.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-violet-100/65">{v.desc}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            custom={1}
            className="relative"
          >
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-violet-600/40 via-blue-500/20 to-sky-400/30 blur-xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15">
              <img
                src={ABOUT_IMG}
                alt={t.about.founderName}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0812] via-[#0a0812]/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-center">
                <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 shadow-[0_0_25px_rgba(168,85,247,0.7)]">
                  <Crown className="size-6 text-white" />
                </div>
                <p className="text-lg font-black text-white" dir="auto">
                  {t.about.founderName}
                </p>
                <p className="text-sm text-sky-200">{t.about.founderRole}</p>
                <p className="mx-auto mt-3 max-w-sm text-sm italic leading-relaxed text-violet-100/80">
                  “{t.about.founderQuote}”
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const serviceIcons = [Gamepad2, Palette, MonitorPlay, Lightbulb];

export function Services() {
  const { t, isRtl } = useLanguage();
  return (
    <section id="services" className="relative scroll-mt-24 py-24">
      <div className="pointer-events-none absolute top-10 start-1/3 size-80 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col items-center text-center"
        >
          <Eyebrow>{t.services.eyebrow}</Eyebrow>
          <h2
            className={cn(
              "mt-5 text-3xl font-black text-white sm:text-5xl",
              isRtl ? "font-ar-display" : "font-display"
            )}
          >
            {t.services.title}
          </h2>
          <p className="mt-4 max-w-2xl text-violet-100/70">{t.services.subtitle}</p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.services.items.map((item, i) => {
            const Icon = serviceIcons[i] ?? Gamepad2;
            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                custom={i}
                className="group rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1.5 hover:border-blue-400/50 hover:shadow-[0_18px_50px_-15px_rgba(37,99,235,0.5)]"
              >
                <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-sky-500 shadow-[0_0_25px_rgba(139,92,246,0.5)] transition group-hover:scale-110">
                  <Icon className="size-7 text-white" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-violet-100/70">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const { t, isRtl } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`VOLNIX — ${name || "New message"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:volnix714@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    window.setTimeout(() => setSent(false), 4000);
  };

  const inputCls =
    "w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white placeholder:text-violet-200/40 outline-none backdrop-blur transition focus:border-violet-400/60 focus:ring-2 focus:ring-violet-500/30";

  return (
    <section id="contact" className="relative scroll-mt-24 py-24">
      <div className="pointer-events-none absolute bottom-10 start-1/4 size-80 rounded-full bg-violet-700/15 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col items-center text-center"
        >
          <Eyebrow>{t.contact.eyebrow}</Eyebrow>
          <h2
            className={cn(
              "mt-5 text-3xl font-black text-white sm:text-5xl",
              isRtl ? "font-ar-display" : "font-display"
            )}
          >
            {t.contact.title}
          </h2>
          <p className="mt-4 max-w-2xl text-violet-100/70">{t.contact.subtitle}</p>
        </motion.div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-8 md:grid-cols-[1fr_1.4fr]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-4"
          >
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <div className="flex items-center gap-3 text-sky-200">
                <Mail className="size-5" />
                <span className="text-sm font-semibold">{t.contact.emailLabel}</span>
              </div>
              <a
                href="mailto:volnix714@gmail.com"
                className="mt-2 block text-white transition hover:text-sky-200"
                dir="ltr"
              >
                volnix714@gmail.com
              </a>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <div className="flex items-center gap-3 text-sky-200">
                <Gamepad2 className="size-5" />
                <span className="text-sm font-semibold">{t.contact.studioLabel}</span>
              </div>
              <p className="mt-2 text-white">{t.contact.studioValue}</p>
            </div>
          </motion.div>

          <motion.form
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            custom={1}
            onSubmit={handleSubmit}
            className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.contact.name}
                required
                className={inputCls}
              />
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder={t.contact.email}
                required
                className={inputCls}
              />
            </div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.contact.message}
              required
              rows={5}
              className={cn(inputCls, "resize-none")}
            />
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-500 px-7 py-3.5 text-sm font-bold text-white shadow-[0_0_30px_rgba(168,85,247,0.45)] transition hover:shadow-[0_0_45px_rgba(168,85,247,0.75)] hover:brightness-110"
            >
              {sent ? <CheckCircle2 className="size-5" /> : <Send className="size-4" />}
              {sent ? t.contact.sent : t.contact.send}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t, lang } = useLanguage();
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/10 bg-black/40">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center text-center">
          <img
            src={`${import.meta.env.BASE_URL || "/"}images/volnix-logo.png`}
            alt="VOLNIX"
            className="h-36 w-auto rounded-2xl object-contain shadow-[0_0_35px_rgba(124,58,237,0.35)] sm:h-44"
          />

          <p className="mt-5 text-sm text-violet-100/70">{t.footer.madeWith}</p>

          {/* Founder credit — required by the studio owner */}
          <div className="mt-6 rounded-2xl border border-violet-400/25 bg-gradient-to-r from-violet-500/10 via-blue-500/10 to-sky-400/10 px-6 py-4">
            <p className="text-xs uppercase tracking-[0.25em] text-violet-300/80">
              {t.footer.credit}
            </p>
            <p
              className="mt-1 bg-gradient-to-r from-violet-300 via-blue-300 to-sky-200 bg-clip-text text-xl font-black text-transparent sm:text-2xl"
              dir="auto"
            >
              {t.footer.founder}
            </p>
            {lang === "ar" && (
              <p className="mt-1 text-sm text-violet-100/80" dir="auto">
                ياسين إبراهيم الشافعي
              </p>
            )}
          </div>

          <p className="mt-6 text-xs text-violet-200/50">
            © {year} VOLNIX. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
