import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Star,
  Flame,
  Coffee,
  Waves,
  GraduationCap,
  Heart,
  ArrowUp,
  MessageCircle,
  Sun,
  Moon,
} from "lucide-react";
import { cafeImages } from "@/lib/cafe-images";

const LOGO_URL = "/images/logo.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sea Salt Café | Breakfast & Lunch on Glenashley Beach, Durban North" },
      {
        name: "description",
        content:
          "Coastal-inspired café at 20 The Promenade, Glenashley. Hearty breakfasts, wood-fired pizzas, gourmet burgers, expert coffee — with ocean views. Open daily 7AM–3PM.",
      },
      { property: "og:title", content: "Sea Salt Café | Glenashley Beach" },
      { property: "og:description", content: "Breakfast & lunch with an Indian Ocean view." },
      { property: "og:image", content: cafeImages[0] },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: SeaSaltCafe,
});

/* ---------- Shared bits ---------- */

const NAV = [
  { id: "story", label: "Our Story" },
  { id: "menu", label: "Menu" },
  { id: "gallery", label: "Gallery" },
  { id: "events", label: "Events" },
  { id: "reserve", label: "Reserve" },
  { id: "visit", label: "Find Us" },
];

function WaveDivider({ flip = false, color = "var(--pearl)" }: { flip?: boolean; color?: string }) {
  return (
    <div className={`w-full overflow-hidden leading-none ${flip ? "rotate-180" : ""}`} aria-hidden>
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-12 w-full md:h-20">
        <path
          d="M0,40 C240,90 480,0 720,40 C960,80 1200,20 1440,50 L1440,90 L0,90 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}

function SectionHeader({ kicker, title, sub }: { kicker?: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      {kicker && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-script text-2xl text-teal"
        >
          {kicker}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-display mt-2 text-4xl font-bold md:text-5xl"
      >
        {title}
      </motion.h2>
      {sub && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-muted-foreground md:text-lg"
        >
          {sub}
        </motion.p>
      )}
    </div>
  );
}

/* ---------- Page ---------- */

function SeaSaltCafe() {
  const [loading, setLoading] = useState(true);
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1600);
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      setShowTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll);
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>

      <Header
        scrolled={scrolled}
        navOpen={navOpen}
        setNavOpen={setNavOpen}
        dark={dark}
        setDark={setDark}
      />

      <Hero />
      <WaveDivider />
      <Story />
      <WaveDivider flip color="var(--sand)" />
      <Menu_ />
      <WaveDivider color="var(--pearl)" />
      <Gallery />
      <Events />
      <Reserve />
      <Testimonials />
      <FindUs />
      <Footer />

      {/* WhatsApp */}
      <a
        href="https://wa.me/27825501145?text=Hi%20Sea%20Salt%20Café!%20I'd%20like%20to%20find%20out%20more%20%2F%20make%20a%20reservation."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-coral text-white shadow-card transition-transform hover:scale-110"
        aria-label="WhatsApp Sea Salt Café"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-coral opacity-30" />
        <MessageCircle className="relative h-6 w-6" />
      </a>

      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-24 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-teal text-navy shadow-card hover:scale-110"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Loading ---------- */

function LoadingScreen() {
  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[100] flex items-center justify-center gradient-ocean"
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <img src={LOGO_URL} alt="Sea Salt Café" className="mx-auto h-28 w-auto mb-4" />
          <svg viewBox="0 0 200 20" className="mx-auto mt-3 h-4 w-48">
            <motion.path
              d="M2,10 Q50,0 100,10 T198,10"
              fill="none"
              stroke="var(--teal)"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
            />
          </svg>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ---------- Header ---------- */

function Header({
  scrolled,
  navOpen,
  setNavOpen,
  dark,
  setDark,
}: {
  scrolled: boolean;
  navOpen: boolean;
  setNavOpen: (v: boolean) => void;
  dark: boolean;
  setDark: (v: boolean) => void;
}) {
  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.6 }}
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "glass py-2 shadow-soft" : "py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5">
          <a href="#top" className="flex items-center gap-2">
            <Logo light={!scrolled} />
          </a>
          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={`relative text-sm font-medium transition-colors hover:text-teal ${
                  scrolled ? "text-foreground" : "text-pearl"
                }`}
              >
                {n.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-teal transition-all duration-300 hover:w-full" />
              </a>
            ))}
            <button
              onClick={() => setDark(!dark)}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                scrolled ? "border-border" : "border-pearl/40 text-pearl"
              }`}
              aria-label="Toggle theme"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href="#reserve"
              className="rounded-full bg-coral px-5 py-2 text-sm font-semibold text-white shadow-soft transition-transform hover:scale-105"
            >
              Reserve
            </a>
          </nav>
          <button
            onClick={() => setNavOpen(true)}
            className={`lg:hidden ${scrolled ? "text-foreground" : "text-pearl"}`}
            aria-label="Open menu"
          >
            <Menu className="h-7 w-7" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {navOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] gradient-ocean lg:hidden"
          >
            <div className="flex justify-end p-6">
              <button
                onClick={() => setNavOpen(false)}
                className="text-pearl"
                aria-label="Close menu"
              >
                <X className="h-8 w-8" />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center gap-6 pt-8">
              {NAV.map((n, i) => (
                <motion.a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={() => setNavOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                  className="font-display text-4xl text-pearl"
                >
                  {n.label}
                </motion.a>
              ))}
              <motion.a
                href="#reserve"
                onClick={() => setNavOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-4 rounded-full bg-coral px-8 py-3 font-semibold text-white"
              >
                Reserve a Table
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <img
        src={LOGO_URL}
        alt="Sea Salt Café"
        className="h-14 w-auto drop-shadow-lg"
      />
    </div>
  );
}


/* ---------- Hero ---------- */

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 150]);
  const headline = "Where the Ocean Meets Your Cup";
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => {
      const i = setInterval(() => {
        setShown((s) => {
          if (s >= headline.length) {
            clearInterval(i);
            return s;
          }
          return s + 1;
        });
      }, 55);
      return () => clearInterval(i);
    }, 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="top" ref={ref} className="relative h-screen min-h-[640px] w-full overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={cafeImages[0]}
          alt="Sea Salt Café — ocean view at Glenashley Beach"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/40 to-navy/90" />
      </motion.div>

      {/* particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="particle absolute bottom-0 block h-1 w-1 rounded-full bg-pearl/70"
            style={{
              left: `${(i * 53) % 100}%`,
              animationDuration: `${10 + (i % 7) * 2}s`,
              animationDelay: `${(i * 0.7) % 6}s`,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute right-6 top-24 z-10 flex items-center gap-2 rounded-full glass-dark px-4 py-2 text-pearl"
      >
        <span className="pulse-dot block h-2 w-2 rounded-full bg-emerald-400" />
        <span className="text-sm font-medium">Open Daily · 7AM – 3PM</span>
      </motion.div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center text-pearl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8 }}
          className="font-script text-2xl text-teal md:text-3xl"
        >
          Glenashley Beach · Durban North
        </motion.p>
        <h1 className="font-display mt-3 max-w-4xl text-5xl font-bold leading-[1.05] md:text-7xl">
          {headline.slice(0, shown)}
          <span className="inline-block w-1 -translate-y-1 animate-pulse bg-teal align-middle">
            &nbsp;
          </span>
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: shown >= headline.length ? 1 : 0 }}
          transition={{ duration: 0.8 }}
          className="mt-6 max-w-xl text-base text-pearl/80 md:text-lg"
        >
          Breakfast &amp; lunch by the Indian Ocean — wood-fired pizzas, gourmet burgers,
          freshly caught fish, and expert barista coffee.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: shown >= headline.length ? 1 : 0, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <a
            href="#menu"
            className="rounded-full bg-coral px-7 py-3 font-semibold text-white shadow-card transition-transform hover:scale-105"
          >
            Explore Our Menu
          </a>
          <a
            href="#reserve"
            className="rounded-full border-2 border-pearl px-7 py-3 font-semibold text-pearl transition-colors hover:bg-pearl hover:text-navy"
          >
            Reserve a Table
          </a>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.6, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-pearl/70"
      >
        <ChevronDown className="h-7 w-7" />
      </motion.div>
    </section>
  );
}

/* ---------- Story ---------- */

const STORY_FEATURES = [
  { icon: Flame, label: "Wood-Fired Oven" },
  { icon: Coffee, label: "Expert Barista" },
  { icon: Waves, label: "Ocean View" },
  { icon: GraduationCap, label: "Silwood-Trained Chef" },
];

function Story() {
  return (
    <section id="story" className="relative bg-pearl py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-2 md:items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative h-[520px]"
        >
          <div className="absolute left-0 top-0 h-64 w-48 overflow-hidden rounded-2xl border-4 border-gold shadow-card">
            <img src={cafeImages[3]} alt="Sea Salt Café food" className="h-full w-full object-cover" />
          </div>
          <div className="absolute right-0 top-12 h-72 w-56 overflow-hidden rounded-2xl border-4 border-pearl shadow-card">
            <img src={cafeImages[10]} alt="Café interior" className="h-full w-full object-cover" />
          </div>
          <div className="absolute bottom-0 left-12 h-56 w-64 overflow-hidden rounded-2xl border-4 border-teal shadow-card">
            <img src={cafeImages[20]} alt="Ocean view" className="h-full w-full object-cover" />
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="absolute bottom-20 right-2 max-w-[200px] rounded-xl bg-navy p-4 text-pearl shadow-card"
          >
            <p className="font-script text-lg text-teal">"by the sea, with love"</p>
          </motion.div>
        </motion.div>

        <div>
          <p className="font-script text-2xl text-teal">our story</p>
          <h2 className="font-display mt-2 text-4xl font-bold md:text-5xl">
            A coastal café, born from a love of the ocean.
          </h2>
          <div className="mt-6 space-y-4 text-muted-foreground md:text-lg">
            <p>
              Sea Salt Café was born from a passion for good food, great coffee, and a deep love
              for the ocean. Perched directly opposite Glenashley Beach on The Promenade in
              Durban North, every seat carries the sound and spirit of the Indian Ocean.
            </p>
            <p>
              Our Silwood-trained chef brings expertise and heart to every dish — from hearty
              breakfasts to wood-fired pizzas, gourmet burgers, and freshly caught fish specials.
              Our expert barista crafts every cup with care, and our cakes and pastries are baked
              to delight.
            </p>
            <p>
              We're proud to be part of the Durban North community. Come stay a while — and let us
              turn your visit into a memory.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {STORY_FEATURES.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border bg-card p-4 text-center shadow-soft transition hover:-translate-y-1 hover:shadow-card"
              >
                <f.icon className="mx-auto h-7 w-7 text-teal" />
                <p className="mt-2 text-sm font-semibold">{f.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Menu ---------- */

type Dish = { name: string; desc: string; price: string; img: number; tag?: string };
type Category = { id: string; label: string; items: Dish[] };

const MENU: Category[] = [
  {
    id: "breakfast",
    label: "Breakfast",
    items: [
      { name: "Sea Salt Big Breakfast", desc: "Two eggs, bacon, boerewors, mushrooms, grilled tomato, hash brown & toast", price: "R 145", img: 1 },
      { name: "Eggs Benedict", desc: "Poached eggs on English muffin with bacon & hollandaise", price: "R 115", img: 2 },
      { name: "Smashed Avo on Sourdough", desc: "Toasted sourdough, smashed avocado, feta, chilli & poached eggs", price: "R 110", img: 4 },
      { name: "French Toast", desc: "Brioche French toast, crispy bacon & maple syrup", price: "R 105", img: 5 },
      { name: "Beach Breakfast Wrap", desc: "Scrambled egg, bacon, cheese & avo in a toasted wrap", price: "R 95", img: 6 },
      { name: "Granola Bowl", desc: "House granola, Greek yoghurt, seasonal fruit & honey", price: "R 85", img: 7 },
    ],
  },
  {
    id: "lunch",
    label: "Lunch",
    items: [
      { name: "Chef's Catch of the Day", desc: "Freshly caught fish, chips & seasonal salad — changes daily", price: "Market", img: 8, tag: "Chef's Special" },
      { name: "Calamari & Chips", desc: "Tender Mozambican calamari, lemon butter, fries & tartare", price: "R 165", img: 9 },
      { name: "Prawn Linguine", desc: "Garlic prawns, chilli, cherry tomato & basil", price: "R 185", img: 11 },
      { name: "Grilled Chicken Salad", desc: "Cos lettuce, avo, feta, croutons & lemon dressing", price: "R 130", img: 12 },
      { name: "Beef Stir-Fry", desc: "Strips of beef, seasonal veg, soy-ginger glaze, rice or noodles", price: "R 155", img: 13 },
      { name: "Cape Malay Curry", desc: "Slow-cooked chicken curry, basmati rice, sambals & roti", price: "R 145", img: 14 },
    ],
  },
  {
    id: "pizza",
    label: "Wood-Fired Pizzas",
    items: [
      { name: "Margherita", desc: "San Marzano tomato, fior di latte mozzarella, fresh basil", price: "R 115", img: 15 },
      { name: "Mediterranean", desc: "Olives, feta, peppers, red onion, rocket", price: "R 135", img: 16 },
      { name: "Bacon & Avo", desc: "Crispy bacon, fresh avo, mozzarella, chilli oil", price: "R 145", img: 17 },
      { name: "Prawn & Chilli", desc: "Garlic prawns, mozzarella, fresh chilli, lemon", price: "R 175", img: 18 },
      { name: "Salami Diavola", desc: "Spicy salami, chilli flakes, mozzarella, basil", price: "R 155", img: 19 },
      { name: "Quattro Formaggi", desc: "Mozzarella, gorgonzola, parmesan, feta", price: "R 150", img: 21 },
    ],
  },
  {
    id: "burgers",
    label: "Gourmet Burgers",
    items: [
      { name: "Sea Salt Signature", desc: "200g beef patty, cheddar, bacon, caramelised onion, brioche", price: "R 145", img: 22 },
      { name: "Chicken Avo Burger", desc: "Grilled chicken breast, fresh avo, lettuce, lemon mayo", price: "R 130", img: 23 },
      { name: "Mushroom & Blue Cheese", desc: "Beef patty, sautéed mushrooms, blue cheese, rocket", price: "R 155", img: 24 },
      { name: "BBQ Bacon Beast", desc: "Double beef, double bacon, cheddar, BBQ glaze", price: "R 175", img: 25 },
      { name: "Veggie Stack", desc: "Halloumi, grilled veg, pesto, hummus", price: "R 125", img: 26 },
      { name: "Beach Club Burger", desc: "Chicken, bacon, avo, fried egg, brioche", price: "R 160", img: 27 },
    ],
  },
  {
    id: "coffee",
    label: "Coffee & Drinks",
    items: [
      { name: "Espresso", desc: "Single shot of our house blend", price: "R 25", img: 28 },
      { name: "Cappuccino", desc: "Espresso, steamed milk, velvety foam", price: "R 38", img: 29 },
      { name: "Flat White", desc: "Double shot, silky textured milk", price: "R 40", img: 30 },
      { name: "Café Latte", desc: "Smooth espresso with steamed milk", price: "R 40", img: 31 },
      { name: "Pot of Tea", desc: "Selection of Ceylon, rooibos or green", price: "R 30", img: 32 },
      { name: "Hot Chocolate", desc: "Rich, creamy chocolate with marshmallows", price: "R 45", img: 33 },
    ],
  },
  {
    id: "cakes",
    label: "Cakes & Pastries",
    items: [
      { name: "Carrot Cake", desc: "Spiced carrot cake, cream cheese frosting", price: "R 55", img: 34 },
      { name: "Chocolate Brownie", desc: "Fudgy brownie, dark chocolate ganache", price: "R 45", img: 35 },
      { name: "Cheesecake", desc: "Baked vanilla cheesecake, berry coulis", price: "R 60", img: 36 },
      { name: "Croissant", desc: "Buttery, freshly-baked plain croissant", price: "R 30", img: 37 },
      { name: "Pain au Chocolat", desc: "Flaky pastry with dark chocolate", price: "R 35", img: 38 },
      { name: "Scones & Cream", desc: "Two scones, whipped cream & berry jam", price: "R 50", img: 39 },
    ],
  },
  {
    id: "shakes",
    label: "Milkshakes & Iced Coffee",
    items: [
      { name: "Vanilla Milkshake", desc: "Classic, thick & creamy — takeaway available", price: "R 55", img: 40 },
      { name: "Chocolate Milkshake", desc: "Rich chocolate, whipped cream", price: "R 55", img: 41 },
      { name: "Strawberry Milkshake", desc: "Real strawberry, vanilla ice cream", price: "R 60", img: 42 },
      { name: "Salted Caramel Shake", desc: "Salted caramel, vanilla ice cream, sea salt", price: "R 65", img: 43 },
      { name: "Iced Latte", desc: "Double espresso over ice with cold milk", price: "R 48", img: 44 },
      { name: "Iced Mocha", desc: "Espresso, chocolate, milk, ice & cream", price: "R 55", img: 45 },
    ],
  },
];

function Menu_() {
  const [active, setActive] = useState(MENU[0].id);
  const cat = MENU.find((c) => c.id === active)!;
  return (
    <section id="menu" className="bg-sand/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeader
          kicker="from our kitchen"
          title="The Menu"
          sub="Honest, seasonal cooking with a coastal touch. Prices are illustrative — final menu may vary."
        />

        <div className="sticky top-20 z-30 -mx-5 mb-10 overflow-x-auto px-5">
          <div className="mx-auto flex w-fit min-w-full gap-2 rounded-full glass p-2 shadow-soft">
            {MENU.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active === c.id ? "text-white" : "text-foreground hover:text-teal"
                }`}
              >
                {active === c.id && (
                  <motion.span
                    layoutId="menu-tab"
                    className="absolute inset-0 -z-10 rounded-full bg-navy"
                    transition={{ type: "spring", bounce: 0.2 }}
                  />
                )}
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {cat.items.map((d, i) => (
              <motion.div
                key={d.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="group relative overflow-hidden rounded-3xl bg-card shadow-soft transition hover:-translate-y-2 hover:shadow-card"
              >
                {d.tag && (
                  <span className="absolute left-4 top-4 z-10 rounded-full bg-coral px-3 py-1 text-xs font-bold uppercase text-white shadow-card">
                    {d.tag}
                  </span>
                )}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={cafeImages[d.img]}
                    alt={d.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold">{d.name}</h3>
                    <p className="font-display whitespace-nowrap text-lg font-bold text-coral">
                      {d.price}
                    </p>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{d.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ---------- Gallery ---------- */

function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const photos = cafeImages.slice(0, 24);

  return (
    <section id="gallery" className="bg-pearl py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeader
          kicker="snapshots"
          title="Moments by the Sea"
          sub="A glimpse of our café, our food, and our view."
        />
        <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
          {photos.map((p, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 8) * 0.05 }}
              onClick={() => setLightbox(i)}
              className="group relative mb-4 block w-full overflow-hidden rounded-2xl shadow-soft"
            >
              <img
                src={p}
                alt={`Sea Salt Café gallery ${i + 1}`}
                className="w-full transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-teal/0 transition group-hover:bg-teal/30" />
            </motion.button>
          ))}
        </div>

        <div className="mt-12 rounded-3xl bg-navy p-8 text-center text-pearl">
          <p className="font-script text-2xl text-teal">tag us</p>
          <p className="mt-2 text-lg">Snap your moment by the sea and tag us on Facebook!</p>
          <a
            href="https://www.facebook.com/people/Sea-Salt-Café/61572526555037/"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-coral px-6 py-2 font-semibold text-white"
          >
            <Facebook className="h-4 w-4" /> Follow us on Facebook
          </a>
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-navy/90 backdrop-blur-xl"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute right-6 top-6 text-pearl"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              <X className="h-8 w-8" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((v) => (v! - 1 + photos.length) % photos.length);
              }}
              className="absolute left-4 text-pearl"
              aria-label="Previous"
            >
              <ChevronLeft className="h-10 w-10" />
            </button>
            <motion.img
              key={lightbox}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={photos[lightbox]}
              alt=""
              className="max-h-[85vh] max-w-[90vw] rounded-2xl shadow-card"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((v) => (v! + 1) % photos.length);
              }}
              className="absolute right-4 text-pearl"
              aria-label="Next"
            >
              <ChevronRight className="h-10 w-10" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------- Events ---------- */

const EVENTS = [
  { icon: "🎂", label: "Birthday Celebrations" },
  { icon: "👰", label: "Bridal Showers" },
  { icon: "🤝", label: "Casual Get-Togethers" },
  { icon: "🌊", label: "Community Events" },
];

function Events() {
  return (
    <section id="events" className="relative overflow-hidden bg-navy py-24 text-pearl">
      <div className="absolute inset-0 opacity-30">
        <img src={cafeImages[50]} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy/70" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="font-script text-2xl text-teal">events & functions</p>
          <h2 className="font-display mt-2 text-4xl font-bold md:text-5xl">
            Create Memories With Us
          </h2>
          <p className="mt-4 text-pearl/80 md:text-lg">
            We love hosting events and functions that bring people together. Whether you're planning
            a birthday celebration, a bridal shower, or just a casual get-together — our venue is
            the perfect spot.
          </p>
        </div>

        <div className="mb-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EVENTS.map((e, i) => (
            <motion.div
              key={e.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative h-44 [perspective:1000px]"
            >
              <div className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                <div className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl glass-dark p-6 [backface-visibility:hidden]">
                  <span className="text-5xl">{e.icon}</span>
                  <p className="font-display mt-3 text-center text-lg font-semibold">{e.label}</p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center rounded-3xl bg-teal p-5 text-center text-navy [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <p className="font-medium">
                    Get in touch to discuss your event — we'd love to host you!
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <EnquiryForm />
      </div>
    </section>
  );
}

function EnquiryForm() {
  const [sent, setSent] = useState(false);

  const handle = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nEmail: ${data.get("email")}\nEvent: ${data.get("type")}\nDate: ${data.get("date")}\nGuests: ${data.get("guests")}\nMessage: ${data.get("message")}`,
    );
    window.location.href = `mailto:onthebeachprop@gmail.com?subject=Event%20Enquiry%20-%20Sea%20Salt%20Café&body=${body}`;
    setSent(true);
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.7 }, colors: ["#4ECDC4", "#FF6B6B", "#C9A84C"] });
  };

  const field =
    "w-full rounded-xl border border-pearl/20 bg-pearl/5 px-4 py-3 text-pearl placeholder:text-pearl/50 focus:border-teal focus:outline-none";

  return (
    <form onSubmit={handle} className="mx-auto max-w-3xl rounded-3xl glass-dark p-8">
      <h3 className="font-display mb-6 text-center text-2xl font-semibold">Event Enquiry</h3>
      {sent ? (
        <p className="text-center text-lg">Thanks! We'll be in touch soon. 🌊</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          <input name="name" required placeholder="Your name" className={field} />
          <input name="phone" required placeholder="Phone number" className={field} />
          <input name="email" type="email" required placeholder="Email address" className={`${field} md:col-span-2`} />
          <select name="type" required className={field}>
            <option value="">Type of event</option>
            <option>Birthday Celebration</option>
            <option>Bridal Shower</option>
            <option>Casual Get-Together</option>
            <option>Community Event</option>
            <option>Other</option>
          </select>
          <input name="date" type="date" required className={field} />
          <input name="guests" type="number" min={1} placeholder="Number of guests" className={field} />
          <textarea name="message" rows={3} placeholder="Special requests" className={`${field} md:col-span-2`} />
          <button
            type="submit"
            className="md:col-span-2 rounded-full bg-coral px-6 py-3 font-semibold text-white shadow-card transition hover:scale-[1.02]"
          >
            Send Enquiry
          </button>
        </div>
      )}
    </form>
  );
}

/* ---------- Reserve ---------- */

const TIMES = ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00"];

function Reserve() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ date: "", time: "", party: 2, requests: "", name: "", phone: "", email: "" });
  const [done, setDone] = useState(false);

  const next = () => setStep((s) => Math.min(s + 1, 4));
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const submit = () => {
    const body = encodeURIComponent(
      `Name: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email}\nDate: ${data.date}\nTime: ${data.time}\nParty: ${data.party}\nRequests: ${data.requests}`,
    );
    window.location.href = `mailto:onthebeachprop@gmail.com?subject=Reservation%20-%20Sea%20Salt%20Café&body=${body}`;
    setDone(true);
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: ["#4ECDC4", "#FF6B6B", "#C9A84C"] });
  };

  const field = "w-full rounded-xl border bg-card px-4 py-3 focus:border-teal focus:outline-none";

  return (
    <section id="reserve" className="bg-pearl py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader kicker="reserve" title="Book Your Table" sub="Open daily 7:00 AM – 3:00 PM." />
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl bg-card p-8 shadow-card">
            <div className="mb-6 h-2 overflow-hidden rounded-full bg-muted">
              <motion.div
                className="h-full bg-teal"
                animate={{ width: `${((step + 1) / 5) * 100}%` }}
                transition={{ type: "spring", bounce: 0.2 }}
              />
            </div>

            {done ? (
              <div className="py-10 text-center">
                <p className="font-display text-3xl font-bold">We can't wait to see you! 🌊</p>
                <p className="mt-2 text-muted-foreground">
                  Your booking request has been sent to our team.
                </p>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  className="space-y-4"
                >
                  {step === 0 && (
                    <>
                      <h3 className="font-display text-2xl">Pick a date</h3>
                      <input
                        type="date"
                        className={field}
                        value={data.date}
                        onChange={(e) => setData({ ...data, date: e.target.value })}
                      />
                    </>
                  )}
                  {step === 1 && (
                    <>
                      <h3 className="font-display text-2xl">Choose a time</h3>
                      <div className="grid grid-cols-4 gap-2">
                        {TIMES.map((t) => (
                          <button
                            key={t}
                            onClick={() => setData({ ...data, time: t })}
                            className={`rounded-xl border px-3 py-2 text-sm font-medium transition ${
                              data.time === t ? "border-teal bg-teal text-navy" : "hover:border-teal"
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                  {step === 2 && (
                    <>
                      <h3 className="font-display text-2xl">Party size</h3>
                      <div className="flex items-center justify-center gap-6 py-6">
                        <button
                          onClick={() => setData({ ...data, party: Math.max(1, data.party - 1) })}
                          className="h-12 w-12 rounded-full border-2 border-teal text-2xl font-bold text-teal"
                        >
                          −
                        </button>
                        <span className="font-display w-16 text-center text-5xl">{data.party}</span>
                        <button
                          onClick={() => setData({ ...data, party: Math.min(20, data.party + 1) })}
                          className="h-12 w-12 rounded-full border-2 border-teal text-2xl font-bold text-teal"
                        >
                          +
                        </button>
                      </div>
                    </>
                  )}
                  {step === 3 && (
                    <>
                      <h3 className="font-display text-2xl">Special requests</h3>
                      <textarea
                        rows={4}
                        className={field}
                        value={data.requests}
                        onChange={(e) => setData({ ...data, requests: e.target.value })}
                        placeholder="Allergies, occasions, seating preferences…"
                      />
                    </>
                  )}
                  {step === 4 && (
                    <>
                      <h3 className="font-display text-2xl">Your details</h3>
                      <input
                        placeholder="Full name"
                        className={field}
                        value={data.name}
                        onChange={(e) => setData({ ...data, name: e.target.value })}
                      />
                      <input
                        placeholder="Phone number"
                        className={field}
                        value={data.phone}
                        onChange={(e) => setData({ ...data, phone: e.target.value })}
                      />
                      <input
                        placeholder="Email address"
                        type="email"
                        className={field}
                        value={data.email}
                        onChange={(e) => setData({ ...data, email: e.target.value })}
                      />
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            )}

            {!done && (
              <div className="mt-6 flex justify-between">
                <button
                  onClick={prev}
                  disabled={step === 0}
                  className="rounded-full border px-5 py-2 text-sm font-semibold disabled:opacity-40"
                >
                  Back
                </button>
                {step < 4 ? (
                  <button
                    onClick={next}
                    className="rounded-full bg-navy px-6 py-2 text-sm font-semibold text-pearl"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    onClick={submit}
                    className="rounded-full bg-coral px-6 py-2 text-sm font-semibold text-white"
                  >
                    Confirm Booking
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl bg-navy p-8 text-pearl shadow-card">
              <h3 className="font-script mb-4 text-3xl text-teal">Opening Hours</h3>
              <ul className="space-y-2 font-medium">
                {["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map((d) => (
                  <li key={d} className="flex justify-between border-b border-pearl/15 py-2">
                    <span>{d}</span>
                    <span className="text-teal">7:00 AM – 3:00 PM</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-card p-8 shadow-card">
              <h3 className="font-script mb-4 text-3xl text-teal">Get in Touch</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 text-coral" />
                  <span>20 The Promenade, Glenashley, Durban North, 4051</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-coral" />
                  <a href="tel:+27825501145">+27 82 550 1145</a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-coral" />
                  <a href="tel:+27607648874">+27 60 764 8874</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-coral" />
                  <a href="mailto:onthebeachprop@gmail.com">onthebeachprop@gmail.com</a>
                </li>
                <li className="flex items-center gap-3">
                  <Facebook className="h-5 w-5 text-coral" />
                  <a
                    href="https://www.facebook.com/people/Sea-Salt-Café/61572526555037/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Sea Salt Café on Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */

const REVIEWS = [
  {
    text:
      "What a fabulous hidden gem! This coffee shop has a stunning location right by Glenashley beach. We ate lunch, which was so delicious, and then had takeaway milkshakes for the kids and iced coffees while we walked on the beach. This was the best wood-fired pizza I've ever eaten. My friend had the chef's special which was freshly caught fish, chips and salad. We will be back to try the breakfast next!",
    source: "TripAdvisor Reviewer",
  },
  {
    text:
      "Come early to get the sea view and relax. The new kid on the block. Nothing is too much trouble for the Silwood-trained chef/owner. Excellent friendly staff in this laid-back bistro.",
    source: "TripAdvisor Reviewer",
  },
];

function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % REVIEWS.length), 7000);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-pearl">
      <div className="absolute inset-0 opacity-25">
        <img src={cafeImages[60]} alt="" className="h-full w-full object-cover blur-sm" />
        <div className="absolute inset-0 bg-navy/60" />
      </div>
      <div className="relative mx-auto max-w-3xl px-5 text-center">
        <p className="font-script text-2xl text-teal">kind words</p>
        <h2 className="font-display mt-2 text-4xl font-bold md:text-5xl">From Our Guests</h2>
        <div className="mt-10 flex justify-center gap-1 text-gold">
          {Array.from({ length: 5 }).map((_, k) => (
            <Star key={k} className="h-5 w-5 fill-current" />
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mx-auto mt-6 rounded-3xl glass-dark p-8 text-lg italic md:text-xl"
          >
            <span className="font-display block text-6xl leading-none text-teal">"</span>
            <p className="-mt-4">{REVIEWS[i].text}</p>
            <footer className="mt-6 not-italic">
              <span className="font-semibold">— {REVIEWS[i].source}</span>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
        <div className="mt-6 flex justify-center gap-2">
          {REVIEWS.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              className={`h-2 rounded-full transition-all ${
                k === i ? "w-8 bg-teal" : "w-2 bg-pearl/40"
              }`}
              aria-label={`Show review ${k + 1}`}
            />
          ))}
        </div>
        <p className="mt-8 text-pearl/80">
          Enjoyed your visit?{" "}
          <a
            href="https://www.facebook.com/people/Sea-Salt-Café/61572526555037/"
            target="_blank"
            rel="noreferrer"
            className="text-teal underline underline-offset-4"
          >
            Leave us a review on Facebook
          </a>
          .
        </p>
      </div>
    </section>
  );
}

/* ---------- Find Us ---------- */

function FindUs() {
  return (
    <section id="visit" className="bg-sand/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeader kicker="visit us" title="Find Us by the Sea" />
        <div className="relative overflow-hidden rounded-3xl shadow-card">
          <iframe
            title="Sea Salt Café location"
            src="https://www.google.com/maps?q=20+The+Promenade,+Glenashley,+Durban+North&output=embed"
            className="h-[480px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="absolute left-6 top-6 max-w-sm rounded-2xl glass p-6 shadow-card">
            <p className="font-script text-2xl text-teal">say hello</p>
            <h3 className="font-display mt-1 text-2xl font-bold">Sea Salt Café</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex gap-2">
                <MapPin className="h-4 w-4 text-coral" />
                20 The Promenade, Glenashley, Durban North, 4051
              </li>
              <li className="flex gap-2">
                <Phone className="h-4 w-4 text-coral" />
                +27 82 550 1145 / +27 60 764 8874
              </li>
              <li className="flex gap-2">
                <Mail className="h-4 w-4 text-coral" />
                onthebeachprop@gmail.com
              </li>
              <li className="flex gap-2">
                <Clock className="h-4 w-4 text-coral" />
                Daily 7:00 AM – 3:00 PM
              </li>
            </ul>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=-29.761969,31.06454"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-coral px-4 py-2 text-sm font-semibold text-white"
            >
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  return (
    <footer className="relative bg-navy text-pearl">
      <WaveDivider color="var(--sand)" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm text-pearl/70">
            A coastal-inspired coffee shop with an ocean view · Glenashley, Durban North.
          </p>
          <a
            href="https://www.facebook.com/people/Sea-Salt-Café/61572526555037/"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-pearl/20 transition hover:border-teal hover:text-teal"
            aria-label="Facebook"
          >
            <Facebook className="h-5 w-5" />
          </a>
        </div>
        <div>
          <h4 className="font-display mb-4 text-lg">Explore</h4>
          <ul className="space-y-2 text-sm text-pearl/80">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="transition hover:text-teal">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display mb-4 text-lg">Stay in the loop</h4>
          <p className="mb-3 text-sm text-pearl/70">
            Be the first to hear about specials &amp; events.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const email = (new FormData(e.currentTarget).get("email") as string) || "";
              window.location.href = `mailto:onthebeachprop@gmail.com?subject=Newsletter%20signup&body=Please%20add%20me:%20${encodeURIComponent(email)}`;
            }}
            className="flex gap-2"
          >
            <input
              name="email"
              type="email"
              required
              placeholder="you@email.com"
              className="flex-1 rounded-full border border-pearl/20 bg-pearl/5 px-4 py-2 text-sm placeholder:text-pearl/50 focus:border-teal focus:outline-none"
            />
            <button className="rounded-full bg-coral px-4 py-2 text-sm font-semibold text-white">
              Join
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-pearl/10 py-5 text-center text-xs text-pearl/60">
        © 2025 Sea Salt Café · 20 The Promenade, Glenashley, Durban North · Made with{" "}
        <Heart className="inline h-3 w-3 text-coral" /> by the sea
      </div>
    </footer>
  );
}
