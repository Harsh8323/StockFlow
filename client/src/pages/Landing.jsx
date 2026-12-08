import { Link } from 'react-router-dom';
import { ArrowRight, Boxes, ChartNoAxesCombined, Package, Plus, ReceiptText, Store, Truck, UsersRound } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaBox, FaCircleCheck, FaClockRotateLeft } from 'react-icons/fa6';
import { Hero } from '../components/Hero.jsx';
import Logo from '../components/Logo.jsx';
import bgImage from '../assets/hero-bg.png';
import { landingSpring } from '../utils/landingMotion.js';

const FEATURES = [
  { icon: Package, title: 'Know your stock levels', description: 'Track SKUs, set reorder levels, and see what needs restocking.' },
  { icon: ReceiptText, title: 'Turn orders into invoices', description: 'Deduct stock as you create orders and download itemized GST invoices.' },
  { icon: ChartNoAxesCombined, title: 'See what sells', description: 'Follow sales, order status, and stock adjustments from one workspace.' },
];

const SOLUTIONS = [
  { icon: Store, title: 'Retail and e-commerce', description: 'Keep your product catalog and stock counts up to date as orders come in.' },
  { icon: Truck, title: 'Wholesale distribution', description: 'Track orders from placement to delivery and share GST invoices with customers.' },
  { icon: UsersRound, title: 'Small operations teams', description: 'Give staff access to daily work while admins manage accounts and stock adjustments.' },
];

const SAMPLE_STOCK = [
  { sku: 'SF-4192', name: 'Packing tape', units: 128, low: false },
  { sku: 'SF-4208', name: 'Shipping carton', units: 12, low: true },
  { sku: 'SF-4216', name: 'Thermal labels', units: 64, low: false },
];

const FAQS = [
  {
    q: 'What is StockFlow?',
    a: 'StockFlow is a modern inventory and order management platform for small and medium businesses. It covers products, customers, orders, stock tracking, GST invoices, analytics, and team management in one integrated system.',
  },
  {
    q: 'Do I need technical skills to use it?',
    a: 'No. StockFlow is designed for shop owners, operations staff, and warehouse teams — not developers. The interface is clean, intuitive, and ready to use out of the box.',
  },
  {
    q: 'How does inventory tracking work?',
    a: 'Stock updates automatically when you create or cancel orders. Admins can also make manual adjustments with reason codes. Every change is recorded in an append-only inventory log with before/after balances.',
  },
  {
    q: 'Can I generate GST invoices?',
    a: 'Yes. Every order generates a branded PDF invoice with GST breakdown, itemized totals, and your business details. Invoices are available for download from the orders list and order detail page.',
  },
  {
    q: 'What user roles are supported?',
    a: 'Admin and Staff. Admins have full access to manage users, settings, analytics, and stock adjustments. Staff can handle day-to-day operations on products, customers, and orders.',
  },
  {
    q: 'Is my data secure?',
    a: 'StockFlow requires sign-in and uses admin and staff permissions to control access. Stock changes are recorded in the inventory log.',
  },
];

function InventoryExample() {
  return (
    <figure className="inventory-example">
      <figcaption className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-7">
        <span className="flex items-center gap-2.5 text-sm text-white">
          <Boxes size={18} className="text-brand-300" /> Stock levels
        </span>
        <span className="text-xs text-slate-400">Example inventory</span>
      </figcaption>
      <div className="px-5 py-5 sm:px-7 sm:py-7">
        <div className="flex items-baseline gap-3">
          <span className="text-4xl font-light tracking-tight text-white sm:text-5xl">{SAMPLE_STOCK.reduce((total, item) => total + item.units, 0)}</span>
          <span className="text-sm text-slate-300">units on hand</span>
        </div>
        <table className="mt-6 w-full text-left text-sm">
          <thead className="border-b border-white/10 text-xs text-slate-400">
            <tr><th scope="col" className="pb-2 font-normal">Product</th><th scope="col" className="pb-2 text-right font-normal">Stock</th></tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {SAMPLE_STOCK.map(({ sku, name, units, low }) => (
              <tr key={sku}>
                <td className="py-3 text-white">{name}<span className="block text-xs text-slate-400">{sku}</span></td>
                <td className="py-3 text-right">
                  <span className={low ? 'badge-amber' : 'text-slate-200'}>{units}{low && ' / Low stock'}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

export default function Landing() {
  const reduceMotion = useReducedMotion();
  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    transition: reduceMotion ? { duration: 0 } : landingSpring,
    viewport: { once: true, margin: '0px 0px 40px 0px' },
  };

  return (
    <div className="marketing-site min-h-screen font-sans text-white">
      <Hero
        logoText="StockFlow"
        navItems={[
          { label: 'Features', href: '#features' },
          { label: 'Solutions', href: '#solutions' },
          { label: 'FAQ', href: '#faq' },
        ]}
        signInText="Sign In"
        signInHref="/login"
        getStartedText="Start Free"
        getStartedHref="/register"
        badgeText="SMART INVENTORY MANAGEMENT"
        titleLine1="Take Control"
        titleLine2Start="Of Every "
        titleLine2Accent="SKU"
        description="Simplify your inventory and order management. Track your stock levels, create orders with built-in GST calculations, and gain operational visibility from a single dashboard."
        primaryCtaText="Start Free"
        primaryCtaHref="/register"
        secondaryCtaText="Explore Features"
        secondaryCtaHref="#features"
        backgroundImage={bgImage}
        socialLinks={[]}
        stats={[
          {
            value: 'Instant',
            label: 'Stock Deduction',
            icon: <FaBox className="h-4 w-4 fill-current" />,
          },
          {
            value: 'Built-in',
            label: 'GST Support',
            icon: <FaCircleCheck className="h-4 w-4 fill-current" />,
          },
          {
            value: '100%',
            label: 'Audit Trail',
            icon: <FaClockRotateLeft className="h-4 w-4 fill-current" />,
          },
        ]}
      />

      <section id="features" className="landing-features">
        <div className="marketing-wrap grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-20">
          <motion.div {...reveal}>
            <h2 className="marketing-title">From stockroom<br className="hidden sm:block" /> to <span className="warm-text">sale.</span></h2>
            <dl className="mt-7">
              {FEATURES.map(({ icon: Icon, title, description }) => (
                <div key={title} className="feature-line">
                  <dt><Icon size={19} aria-hidden="true" /><span>{title}</span></dt>
                  <dd>{description}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
          <motion.div {...reveal}><InventoryExample /></motion.div>
        </div>
      </section>

      <section id="solutions" className="marketing-solutions">
        <div className="marketing-wrap solutions-layout">
          <motion.div {...reveal}>
            <h2 className="marketing-title solutions-title">Built for the way you <span className="warm-text">move stock.</span></h2>
          </motion.div>
          <ul className="solutions-list">
            {SOLUTIONS.map(({ icon: Icon, title, description }) => (
              <motion.li key={title} {...reveal} className="solution-copy">
                <span className="solution-icon"><Icon size={21} aria-hidden="true" /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section id="faq" className="marketing-wrap grid gap-8 lg:grid-cols-[.68fr_1fr] lg:gap-20">
        <motion.div {...reveal}>
          <h2 className="marketing-title">Questions?</h2>
          <a className="mt-4 inline-flex items-center gap-2 text-sm text-brand-300 hover:text-white" href="mailto:support@stockflow.io">
            Contact support <ArrowRight size={15} aria-hidden="true" />
          </a>
        </motion.div>
        <div className="faq-list">
          {FAQS.map(({ q, a }) => (
            <motion.details key={q} {...reveal}>
              <summary>{q}<Plus size={17} aria-hidden="true" /></summary>
              <p>{a}</p>
            </motion.details>
          ))}
        </div>
      </section>

      <footer className="marketing-footer">
        <div className="marketing-wrap">
          <motion.div {...reveal} className="flex flex-wrap items-center justify-between gap-6 pb-10">
            <h2 className="marketing-title">Put your stock<br className="sm:hidden" /> <span className="warm-text">in order.</span></h2>
            <Link to="/register" className="btn-primary">Start free <ArrowRight size={16} /></Link>
          </motion.div>
          <motion.div {...reveal} className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t border-white/10 pt-7">
            <Logo variant="light" />
            <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
              <a href="#features" className="hover:text-white">Features</a>
              <a href="#solutions" className="hover:text-white">Solutions</a>
              <Link to="/login" className="hover:text-white">Sign in</Link>
            </nav>
            <p className="text-xs text-slate-400">&copy; {new Date().getFullYear()} StockFlow</p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
