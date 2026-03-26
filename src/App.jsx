import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Phone, Mail, MapPin, CheckCircle2, Upload, Truck, Palette, Printer, Package, Shirt, PenTool, Star, ChevronRight, Search, ShoppingCart, FileText, Clock3 } from 'lucide-react';

const business = {
  name: 'XPS Group',
  tagline: 'Your Industry Leader for all things printed',
  phone: '0414 597 869',
  email: 'sales@xpsgroup.com.au',
  address: '1/58 Stennett Rd, Ingleburn NSW 2565, Australia',
  hours: 'Mon–Fri, 9:00 am – 5:00 pm',
  heroText:
    'Printing, signage, apparel, merchandise, and marketing collateral delivered through one supplier.',
};

const productGroups = [
  {
    key: 'print',
    title: 'Print',
    icon: Printer,
    description: 'Core commercial print products for campaigns, events, and everyday business use.',
    items: [
      'Offset Print',
      'Digital Print',
      'Web Print',
      'Brochures',
      'Catalogues',
      'Flyers',
      'Posters',
      'Folders',
      'Business Cards',
      'Plastic Cards',
      'Labels',
      'Stickers',
      'Carton / Packaging',
      'Spot UV & Foiling',
    ],
  },
  {
    key: 'signage',
    title: 'Signage',
    icon: Package,
    description: 'Large-format signage and display products for retail, events, vehicles, and worksites.',
    items: [
      'Large Format Printing',
      'A-Frames',
      'Banners',
      'Pull Up Banners',
      'Signage',
      'Light Boxes',
      'Slim Line Boxes',
      'Flatbed Printing',
      'Core Flute Signs',
      'Vehicle Signage',
      'Building Signage',
    ],
  },
  {
    key: 'apparel',
    title: 'Apparel & Promo',
    icon: Shirt,
    description: 'Branded clothing, promo items, and merchandise to support campaigns and teams.',
    items: [
      'Promo Bags',
      'Embroidery',
      'Uniforms',
      'Heat Transfer on Shirts',
      'Air Fresheners',
      'Merchandise',
    ],
  },
  {
    key: 'creative',
    title: 'Creative & Digital',
    icon: PenTool,
    description: 'Brand and design support to help customers move from idea to finished campaign.',
    items: ['Graphic Design', 'Branding / Concepts', 'Websites'],
  },
];

const featuredProducts = [
  {
    id: 'business-cards',
    name: 'Business Cards',
    category: 'Print',
    summary: 'Premium business cards with stock, finish, and quantity options.',
    basePrice: 79,
    options: {
      size: ['90 x 55 mm', 'Square 65 x 65 mm'],
      stock: ['350gsm Matt', '400gsm Silk', '450gsm Uncoated'],
      finish: ['No Finish', 'Matt Celloglaze', 'Spot UV'],
      sided: ['Single Sided', 'Double Sided'],
      qty: [250, 500, 1000, 2000],
    },
  },
  {
    id: 'flyers',
    name: 'Flyers',
    category: 'Print',
    summary: 'A5 and DL flyers for promos, menus, launches, and handouts.',
    basePrice: 109,
    options: {
      size: ['DL', 'A5', 'A4'],
      stock: ['150gsm Gloss', '170gsm Silk', '250gsm Matt'],
      finish: ['No Finish', 'Gloss Laminate', 'Matt Laminate'],
      sided: ['Single Sided', 'Double Sided'],
      qty: [250, 500, 1000, 2500],
    },
  },
  {
    id: 'banners',
    name: 'Vinyl Banners',
    category: 'Signage',
    summary: 'Indoor and outdoor banner printing with hemming and eyelets available.',
    basePrice: 149,
    options: {
      size: ['1200 x 600 mm', '1800 x 900 mm', '2400 x 1200 mm'],
      stock: ['Standard Vinyl', 'Mesh Banner'],
      finish: ['Hems Only', 'Hems + Eyelets'],
      sided: ['Single Sided'],
      qty: [1, 2, 5, 10],
    },
  },
  {
    id: 'corflute-signs',
    name: 'Core Flute Signs',
    category: 'Signage',
    summary: 'Rigid temporary signage for events, construction, and real estate.',
    basePrice: 89,
    options: {
      size: ['A3', 'A2', '600 x 900 mm'],
      stock: ['3mm Corflute', '5mm Corflute'],
      finish: ['Standard Cut'],
      sided: ['Single Sided', 'Double Sided'],
      qty: [1, 5, 10, 25],
    },
  },
  {
    id: 'uniforms',
    name: 'Uniforms',
    category: 'Apparel',
    summary: 'Branded apparel with embroidery and heat transfer options.',
    basePrice: 39,
    options: {
      size: ['S', 'M', 'L', 'XL', '2XL'],
      stock: ['Cotton Tee', 'Polo', 'Hi-Vis Shirt'],
      finish: ['Embroidery', 'Heat Transfer'],
      sided: ['Front Only', 'Front + Back'],
      qty: [10, 25, 50, 100],
    },
  },
  {
    id: 'stickers',
    name: 'Stickers & Labels',
    category: 'Print',
    summary: 'Custom stickers and labels for product packaging and promotions.',
    basePrice: 99,
    options: {
      size: ['50 x 50 mm', '90 x 55 mm', '100 x 100 mm'],
      stock: ['Paper', 'Vinyl'],
      finish: ['Gloss', 'Matt'],
      sided: ['Single Sided'],
      qty: [100, 250, 500, 1000],
    },
  },
];

const testimonials = [
  {
    name: 'Marketing Manager',
    company: 'Retail Client',
    quote: 'The new site structure makes it easy for our team to quote and reorder signage, flyers, and uniforms in one place.',
  },
  {
    name: 'Operations Lead',
    company: 'Trade Supplier',
    quote: 'A much clearer experience than a basic brochure site. Customers can now understand the product range and enquire faster.',
  },
  {
    name: 'Small Business Owner',
    company: 'Hospitality Brand',
    quote: 'The instant-pricing style product pages and upload flow are exactly what we needed for repeat orders.',
  },
];

const faqs = [
  {
    q: 'What should I include when requesting a quote?',
    a: 'Provide quantity, stock type and thickness, finished size, whether the job is single or double sided, and whether artwork is already designed.',
  },
  {
    q: 'Can customers upload artwork after ordering?',
    a: 'Yes. The site includes an upload-first or upload-later workflow so jobs can be placed quickly and artwork can follow.',
  },
  {
    q: 'Does XPS handle more than just print?',
    a: 'Yes. The product mix spans print, signage, promo items, apparel, branding, and websites, making the business suitable for a multi-service online storefront.',
  },
  {
    q: 'Can this become a real ecommerce site?',
    a: 'Yes. This front-end prototype is structured so a developer can connect it to Shopify, WooCommerce, Stripe, a custom quoting engine, or a CRM workflow.',
  },
];

function cls(...parts) {
  return parts.filter(Boolean).join(' ');
}

function priceFor(product, selections) {
  let price = product.basePrice;
  const qty = Number(selections.qty || 0);
  const finish = selections.finish || '';
  const sided = selections.sided || '';
  const stock = selections.stock || '';

  price += qty >= 1000 ? 45 : qty >= 500 ? 20 : qty >= 100 ? 10 : qty >= 10 ? 5 : 0;
  price += /UV|Foil|Laminate|Celloglaze|Embroidery/i.test(finish) ? 30 : 0;
  price += /Double/i.test(sided) ? 18 : 0;
  price += /450gsm|Hi-Vis|Mesh/i.test(stock) ? 24 : 0;

  return price;
}

function ProductConfigurator({ product }) {
  const [selections, setSelections] = useState({
    size: product.options.size[0],
    stock: product.options.stock[0],
    finish: product.options.finish[0],
    sided: product.options.sided[0],
    qty: product.options.qty[0],
  });

  const total = useMemo(() => priceFor(product, selections), [product, selections]);

  const fields = [
    ['size', 'Size'],
    ['stock', 'Material / Stock'],
    ['finish', 'Finish'],
    ['sided', 'Print Sides'],
    ['qty', 'Quantity'],
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-medium text-slate-500">{product.category}</div>
            <h3 className="text-2xl font-semibold tracking-tight">{product.name}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{product.summary}</p>
          </div>
          <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
            Instant estimate
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {fields.map(([key, label]) => (
            <label key={key} className="block">
              <div className="mb-2 text-sm font-medium text-slate-700">{label}</div>
              <select
                value={selections[key]}
                onChange={(e) => setSelections((prev) => ({ ...prev, [key]: e.target.value }))}
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none"
              >
                {product.options[key].map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      </div>

      <div className="rounded-[28px] border border-slate-200 bg-slate-900 p-6 text-white shadow-sm">
        <div className="text-sm font-medium text-slate-300">Estimated total</div>
        <div className="mt-2 text-4xl font-semibold tracking-tight">${total}.00</div>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          This is a front-end estimate for the prototype. Final production pricing can later be connected to your live pricing rules.
        </p>

        <div className="mt-6 space-y-3 rounded-3xl bg-white/10 p-4">
          {Object.entries(selections).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between gap-4 border-b border-white/10 py-2 last:border-b-0">
              <span className="text-sm capitalize text-slate-300">{key}</span>
              <span className="text-sm font-medium text-white">{value}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-3">
          <button className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900">
            Add to cart
          </button>
          <button className="rounded-2xl border border-white/20 px-5 py-3 text-sm font-medium text-white">
            Upload artwork later
          </button>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ eyebrow, title, body }) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? <div className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">{eyebrow}</div> : null}
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 md:text-5xl">{title}</h2>
      {body ? <p className="mt-4 text-base leading-8 text-slate-600 md:text-lg">{body}</p> : null}
    </div>
  );
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState(featuredProducts[0]);

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return featuredProducts;
    return featuredProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.summary.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  const navItems = [
    ['home', 'Home'],
    ['services', 'Services'],
    ['shop', 'Shop'],
    ['how-it-works', 'How It Works'],
    ['about', 'About'],
    ['contact', 'Contact'],
  ];

  const stats = [
    { label: 'Service categories', value: '4+' },
    { label: 'Key product lines', value: '30+' },
    { label: 'Business hours', value: '9–5' },
    { label: 'Single supplier model', value: 'Yes' },
  ];

  const sellingPoints = [
    {
      icon: CheckCircle2,
      title: 'One supplier for marketing collateral',
      body: 'The site positions XPS as a single point of supply for print, signage, uniforms, merchandise, and supporting creative work.',
    },
    {
      icon: Truck,
      title: 'Quote-ready order flow',
      body: 'Customers can move from browsing to quoting quickly with the exact production details your current site already asks for.',
    },
    {
      icon: Upload,
      title: 'Artwork-first or artwork-later',
      body: 'The ordering experience supports real-world print workflows where artwork may be ready immediately or supplied after checkout.',
    },
    {
      icon: Palette,
      title: 'Built for campaigns, signage, and uniforms',
      body: 'The architecture supports both standard print products and custom signage or branded apparel lines without feeling disjointed.',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-sm font-bold text-white">
              XPS
            </div>
            <div>
              <div className="text-lg font-semibold tracking-tight">{business.name}</div>
              <div className="text-xs text-slate-500">{business.tagline}</div>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
            {navItems.map(([href, label]) => (
              <a key={href} href={`#${href}`} className="text-slate-600 transition hover:text-slate-950">
                {label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a href={`tel:${business.phone}`} className="rounded-2xl border border-slate-300 px-4 py-2 text-sm font-medium">
              Call now
            </a>
            <a href="#shop" className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm">
              Start order
            </a>
          </div>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-2xl border border-slate-300 p-2 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen ? (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <div className="grid gap-3">
              {navItems.map(([href, label]) => (
                <a key={href} href={`#${href}`} className="rounded-2xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                  {label}
                </a>
              ))}
              <a href={`tel:${business.phone}`} className="rounded-2xl border border-slate-300 px-4 py-3 text-center text-sm font-medium">
                Call {business.phone}
              </a>
            </div>
          </div>
        ) : null}
      </header>

      <main>
        <section id="home" className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.12),_transparent_30%),radial-gradient(circle_at_left,_rgba(15,23,42,0.06),_transparent_35%)]" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1.05fr,0.95fr] lg:py-28">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">
                <Star size={14} /> Online Print Store Prototype
              </div>
              <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 md:text-6xl">
                A full online storefront for XPS Group.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">
                {business.heroText} This build turns XPS from a brochure-style website into a modern, conversion-focused print-commerce experience.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#shop" className="rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm">
                  Shop products
                </a>
                <a href="#contact" className="rounded-2xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900">
                  Request a quote
                </a>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="text-2xl font-semibold tracking-tight text-slate-950">{stat.value}</div>
                    <div className="mt-1 text-sm text-slate-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05 }}>
              <div className="rounded-[32px] border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <div>
                    <div className="text-sm font-medium text-slate-500">Live storefront preview</div>
                    <div className="text-xl font-semibold tracking-tight">Fast quoting for print and signage</div>
                  </div>
                  <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">New</div>
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {[
                    { icon: FileText, title: 'Quote forms', text: 'Structured enquiries for print-ready quoting.' },
                    { icon: ShoppingCart, title: 'Product pages', text: 'Configurable ordering for repeatable products.' },
                    { icon: Upload, title: 'Artwork upload', text: 'Upload now or after checkout.' },
                    { icon: Clock3, title: 'Production flow', text: 'Proof, approve, print, deliver.' },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white">
                          <Icon size={18} />
                        </div>
                        <div className="mt-4 text-base font-semibold">{item.title}</div>
                        <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-[28px] bg-slate-900 p-5 text-white">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm text-slate-300">Featured product</div>
                      <div className="text-2xl font-semibold">Business Cards</div>
                    </div>
                    <div className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium">From $79</div>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {['400gsm Silk', 'Matt Celloglaze', 'Double Sided', '500 Qty'].map((pill) => (
                      <div key={pill} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100">
                        {pill}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="services" className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
            <SectionTitle
              eyebrow="Services"
              title="Structured around the real XPS product mix"
              body="This site architecture uses the services already presented by XPS and groups them into a cleaner, easier-to-shop format for customers."
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
              {productGroups.map((group) => {
                const Icon = group.icon;
                return (
                  <div key={group.key} className="rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-sm">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white">
                      <Icon size={20} />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold tracking-tight">{group.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{group.description}</p>
                    <div className="mt-5 space-y-2">
                      {group.items.slice(0, 7).map((item) => (
                        <div key={item} className="flex items-center gap-2 text-sm text-slate-700">
                          <CheckCircle2 size={16} className="text-emerald-600" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="shop" className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionTitle
                eyebrow="Shop"
                title="Browse products and generate instant estimates"
                body="This is the core ecommerce layer: product discovery, configurable options, estimated pricing, and a direct path to quote or checkout."
              />
              <div className="relative w-full max-w-md">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products"
                  className="w-full rounded-2xl border border-slate-300 bg-white py-3 pl-11 pr-4 outline-none"
                />
              </div>
            </div>

            <div className="mt-10 grid gap-6 xl:grid-cols-[0.95fr,1.05fr]">
              <div className="grid gap-4 sm:grid-cols-2">
                {filteredProducts.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => setActiveProduct(product)}
                    className={cls(
                      'rounded-[28px] border p-5 text-left shadow-sm transition',
                      activeProduct.id === product.id
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-white hover:border-slate-400'
                    )}
                  >
                    <div className="text-sm font-medium opacity-80">{product.category}</div>
                    <div className="mt-2 text-xl font-semibold tracking-tight">{product.name}</div>
                    <p className={cls('mt-3 text-sm leading-6', activeProduct.id === product.id ? 'text-slate-200' : 'text-slate-600')}>
                      {product.summary}
                    </p>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-sm font-semibold">From ${product.basePrice}</span>
                      <ChevronRight size={18} />
                    </div>
                  </button>
                ))}
              </div>

              <ProductConfigurator product={activeProduct} />
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
            <SectionTitle
              eyebrow="Benefits"
              title="Why this version is stronger than a standard brochure website"
              body="The site is designed to sell, not just describe. It helps customers choose products faster and gives XPS a more scalable digital sales channel."
            />

            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {sellingPoints.map((point) => {
                const Icon = point.icon;
                return (
                  <div key={point.title} className="rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-sm">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white">
                      <Icon size={20} />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold tracking-tight">{point.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{point.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="border-t border-slate-200 bg-slate-950 text-white">
          <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
            <SectionTitle
              eyebrow="How It Works"
              title="A better customer flow for quoting and ordering"
              body="Built around the current XPS quoting approach, but translated into a smoother online journey."
            />

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  title: '1. Choose a category',
                  body: 'Customers browse print, signage, apparel, or creative services from a simple storefront.',
                },
                {
                  title: '2. Configure the job',
                  body: 'They select size, stock, finish, sides, and quantity to receive an estimated price.',
                },
                {
                  title: '3. Upload artwork or request design',
                  body: 'The site supports ready-made files as well as projects needing graphic design or branding assistance.',
                },
                {
                  title: '4. Approve and produce',
                  body: 'Proofing, production, and delivery can be connected to your real internal workflow later.',
                },
              ].map((step, index) => (
                <div key={step.title} className="rounded-[28px] border border-white/10 bg-white/5 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-lg font-semibold text-slate-950">
                    {index + 1}
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="border-t border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1fr,1fr]">
            <div>
              <SectionTitle
                eyebrow="About"
                title="Built around the XPS positioning"
                body="The content below reflects the current business positioning: a single supplier model for marketing collateral, strong service standards, and a broad production capability."
              />
            </div>

            <div className="space-y-5">
              {[
                'XPS positions itself as a one-stop supplier for brochures, signs, merchandise, uniforms, and wider marketing collateral.',
                'The current business promise centres on dependable service, quality output, and giving customers one easy point of contact for production needs.',
                'The existing service range extends across print, signage, branding, websites, and related campaign assets, which makes a catalogue-style ecommerce layout a strong fit.',
                'The prototype keeps that same business logic but presents it in a more modern, mobile-friendly format aimed at generating more enquiries and order starts.',
              ].map((paragraph) => (
                <div key={paragraph} className="rounded-[24px] border border-slate-200 bg-slate-50 p-5 text-sm leading-7 text-slate-700 shadow-sm">
                  {paragraph}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
            <SectionTitle
              eyebrow="Testimonials"
              title="Sample social-proof section for trust and conversion"
              body="These are placeholder testimonials in the design, ready to be replaced with real XPS customer feedback."
            />

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {testimonials.map((item) => (
                <div key={item.name + item.company} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex gap-1 text-amber-500">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-700">“{item.quote}”</p>
                  <div className="mt-5 border-t border-slate-200 pt-4">
                    <div className="font-semibold">{item.name}</div>
                    <div className="text-sm text-slate-500">{item.company}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
            <SectionTitle
              eyebrow="FAQ"
              title="Questions this website can answer up front"
              body="A stronger FAQ reduces manual back-and-forth and helps pre-qualify incoming jobs."
            />

            <div className="mt-10 grid gap-4">
              {faqs.map((faq) => (
                <div key={faq.q} className="rounded-[24px] border border-slate-200 bg-slate-50 p-5 shadow-sm">
                  <div className="text-lg font-semibold tracking-tight">{faq.q}</div>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-slate-200 bg-slate-950 text-white">
          <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
            <div className="grid gap-8 lg:grid-cols-[0.95fr,1.05fr]">
              <div>
                <SectionTitle
                  eyebrow="Contact"
                  title="Ready to turn this into your live website"
                  body="This section uses the public XPS contact details and quote prompts already shown on your current website."
                />

                <div className="mt-8 space-y-4">
                  {[
                    { icon: Phone, label: business.phone },
                    { icon: Mail, label: business.email },
                    { icon: MapPin, label: business.address },
                    { icon: Clock3, label: business.hours },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-start gap-4 rounded-[24px] border border-white/10 bg-white/5 p-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-950">
                          <Icon size={18} />
                        </div>
                        <div className="text-sm leading-7 text-slate-200">{item.label}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[32px] border border-white/10 bg-white p-6 text-slate-900 shadow-2xl shadow-black/20 md:p-8">
                <div className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Request a Quote</div>
                <h3 className="mt-2 text-3xl font-semibold tracking-tight">Tell us about your job</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  This form is structured around the information XPS currently asks customers to provide for accurate quoting.
                </p>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <input className="rounded-2xl border border-slate-300 px-4 py-3 outline-none" placeholder="Full name" />
                  <input className="rounded-2xl border border-slate-300 px-4 py-3 outline-none" placeholder="Mobile number" />
                  <input className="rounded-2xl border border-slate-300 px-4 py-3 outline-none md:col-span-2" placeholder="Email address" />
                  <select className="rounded-2xl border border-slate-300 px-4 py-3 outline-none">
                    <option>Select product category</option>
                    <option>Print</option>
                    <option>Signage</option>
                    <option>Apparel & Promo</option>
                    <option>Creative & Digital</option>
                  </select>
                  <input className="rounded-2xl border border-slate-300 px-4 py-3 outline-none" placeholder="Quantity" />
                  <input className="rounded-2xl border border-slate-300 px-4 py-3 outline-none" placeholder="Stock / material type" />
                  <input className="rounded-2xl border border-slate-300 px-4 py-3 outline-none" placeholder="Finished size" />
                  <select className="rounded-2xl border border-slate-300 px-4 py-3 outline-none">
                    <option>Print sides</option>
                    <option>Single sided</option>
                    <option>Double sided</option>
                  </select>
                  <select className="rounded-2xl border border-slate-300 px-4 py-3 outline-none">
                    <option>Artwork status</option>
                    <option>Artwork ready</option>
                    <option>Need design support</option>
                  </select>
                  <textarea className="min-h-[130px] rounded-2xl border border-slate-300 px-4 py-3 outline-none md:col-span-2" placeholder="Extra notes about your project" />
                </div>

                <div className="mt-4 flex items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-4 text-sm text-slate-600">
                  <Upload size={18} /> Attach artwork or supporting files
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button className="rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm">
                    Submit quote request
                  </button>
                  <button className="rounded-2xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900">
                    Email sales team
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:px-6 lg:grid-cols-[1fr,0.8fr,0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-sm font-bold text-white">XPS</div>
              <div>
                <div className="font-semibold tracking-tight">{business.name}</div>
                <div className="text-sm text-slate-500">{business.tagline}</div>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">
              A modern online print, signage, and branded merchandise storefront concept for XPS Group.
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Core Links</div>
            <div className="mt-4 grid gap-2 text-sm text-slate-700">
              {navItems.map(([href, label]) => (
                <a key={href} href={`#${href}`} className="hover:text-slate-950">
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Contact</div>
            <div className="mt-4 grid gap-2 text-sm text-slate-700">
              <a href={`tel:${business.phone}`}>{business.phone}</a>
              <a href={`mailto:${business.email}`}>{business.email}</a>
              <div>{business.address}</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
