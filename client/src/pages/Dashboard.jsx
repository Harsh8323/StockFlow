import { STATUS_COLORS, chartTooltipStyle } from '../utils/chartTheme.js';
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  ShoppingCart,
  Users,
  IndianRupee,
  TrendingUp,
  TrendingDown,
  ChartNoAxesCombined,
  AlertTriangle,
  ArrowRight,
  Clock,
  PackageX,
  Plus,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';

import OrderStatusPill from '../components/OrderStatusPill.jsx';
import PaymentStatusPill from '../components/PaymentStatusPill.jsx';
import Loader from '../components/Loader.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import {
  fetchDashboardStats,
  fetchSalesOverTime,
  fetchTopProducts,
  fetchStatusBreakdown,
} from '../services/dashboardService.js';
import { listRecentOrders } from '../services/orderService.js';
import { listProducts } from '../services/productService.js';
import { formatCurrency, formatNumber, resolveImageUrl } from '../utils/format.js';



const formatShortDate = (iso) => {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
  } catch {
    return iso;
  }
};

const KPI = ({ icon: Icon, tone, label, value, sub, trend }) => {
  const iconColors = {
    brand:   'text-brand-600 dark:text-brand-400',
    emerald: 'text-emerald-600 dark:text-emerald-400',
    amber:   'text-amber-600 dark:text-amber-400',
    rose:    'text-rose-600 dark:text-rose-400',
    indigo:  'text-indigo-600 dark:text-indigo-400',
  };
  return (
    <div className="h-full">
      <div className="card-body flex h-full flex-col px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex items-center gap-2">
          <span className={`grid size-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/5 ${iconColors[tone]}`}><Icon size={15} /></span>
          <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400">{label}</h3>
        </div>
        <p className="mt-3 break-words text-2xl font-normal tabular-nums tracking-tight sm:text-3xl text-slate-900 dark:text-slate-100">
          {value}
        </p>
        {(typeof trend === 'number' || sub) && (
          <div className="mt-2 flex items-center gap-2">
            {typeof trend === 'number' && Number.isFinite(trend) && trend !== 0 && (
              <span
                className={`inline-flex items-center gap-1 text-sm font-medium ${
                  trend >= 0
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {trend >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                {trend >= 0 ? '+' : ''}{trend.toFixed(1)}%
              </span>
            )}
            {sub && <span className="text-sm text-slate-500 dark:text-slate-400">{sub}</span>}
          </div>
        )}
      </div>
    </div>
  );
};

const ChartCard = ({ title, action, children, height = 280, loading }) => (
  <div className="card">
    <div className="card-header">
      <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{title}</h2>
      {action}
    </div>
    <div className="card-body">
      {loading ? (
        <div className="flex items-center justify-center" style={{ height }}>
          <Loader label="Loading…" />
        </div>
      ) : (
        <div style={{ height }}>{children}</div>
      )}
    </div>
  </div>
);

export default function Dashboard() {
  const { user } = useAuth();

  const [stats, setStats] = useState(null);
  const [sales, setSales] = useState(null);
  const [topProducts, setTopProducts] = useState([]);
  const [breakdown, setBreakdown] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [lowStock, setLowStock] = useState([]);

  const [loading, setLoading] = useState({
    stats: true,
    sales: true,
    top: true,
    breakdown: true,
    recent: true,
    low: true,
  });

  const [salesRange, setSalesRange] = useState(30);

  const loadAll = useCallback(async () => {
    const tasks = [
      fetchDashboardStats().then((d) => {
        setStats(d);
      }).finally(() => setLoading((s) => ({ ...s, stats: false }))),
      fetchSalesOverTime(salesRange).then((d) => {
        setSales(d);
      }).finally(() => setLoading((s) => ({ ...s, sales: false }))),
      fetchTopProducts({ days: 30, limit: 5 }).then((d) => {
        setTopProducts(d.items || []);
      }).finally(() => setLoading((s) => ({ ...s, top: false }))),
      fetchStatusBreakdown().then((d) => {
        setBreakdown(d);
      }).finally(() => setLoading((s) => ({ ...s, breakdown: false }))),
      listRecentOrders(5).then((items) => {
        setRecentOrders(items || []);
      }).finally(() => setLoading((s) => ({ ...s, recent: false }))),
      listProducts({
        lowStock: true,
        status: 'active',
        sortBy: 'stockQuantity',
        sortOrder: 'asc',
        limit: 5,
      })
        .then((d) => setLowStock(d.items || []))
        .finally(() => setLoading((s) => ({ ...s, low: false }))),
    ];
    await Promise.allSettled(tasks);
  }, [salesRange]);

  useEffect(() => { loadAll(); }, [loadAll]);

  const totalSalesRevenue = sales?.series?.reduce((sum, p) => sum + p.revenue, 0) || 0;
  const orderStatuses = (breakdown?.orderStatus || []).filter(({ count }) => count > 0);
  const orderCount = orderStatuses.reduce((total, entry) => total + entry.count, 0);
  const totalSalesOrders  = sales?.series?.reduce((sum, p) => sum + p.orders, 0) || 0;

  return (
    <div>
      <header className="dashboard-intro mb-5">
        <div>
          <h1 className="text-4xl font-normal tracking-tight text-white sm:text-5xl">
            Dashboard
          </h1>
          <p className="mt-2 max-w-sm text-sm text-slate-200 sm:text-base">
            Welcome back, {user?.name?.split(' ')[0] || 'there'}.
          </p>
        </div>
        <Link to="/orders/new" className="btn-primary"><Plus size={16} /> New order</Link>
      </header>

      <div className="kpi-strip grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        <KPI
          icon={IndianRupee}
          tone="emerald"
          label="Revenue this month"
          value={loading.stats ? '—' : formatCurrency(stats?.revenue.thisMonth || 0)}
          trend={loading.stats ? undefined : stats?.revenue.pctChange}
          sub={loading.stats ? undefined : `Last month: ${formatCurrency(stats?.revenue.lastMonth || 0)}`}
        />
        <KPI
          icon={ShoppingCart}
          tone="brand"
          label="Orders this month"
          value={loading.stats ? '—' : formatNumber(stats?.orders.thisMonth || 0)}
          trend={loading.stats ? undefined : stats?.orders.pctChange}
          sub={loading.stats ? undefined : `${formatNumber(stats?.orders.pending || 0)} pending`}
        />
        <KPI
          icon={Users}
          tone="indigo"
          label="Active customers"
          value={loading.stats ? '—' : formatNumber(stats?.customers.active || 0)}
          sub={loading.stats ? undefined : "Purchased in last 30 days"}
        />
        <KPI
          icon={Package}
          tone={stats?.inventory.lowStockCount ? 'amber' : 'brand'}
          label="Inventory alerts"
          value={loading.stats ? '—' : formatNumber(stats?.inventory.lowStockCount || 0)}
          sub={loading.stats ? undefined : `${formatNumber(stats?.inventory.outOfStockCount || 0)} out of stock`}
        />
      </div>

      {/* Sales chart + Status breakdown */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChartCard
            title="Sales over time"
            height={sales?.series?.some(({ revenue, orders }) => revenue || orders) ? 260 : 184}
            loading={loading.sales}
            action={
              <div className="flex items-center gap-1.5 text-xs">
                {[7, 30, 90].map((d) => (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={salesRange === d}
                    onClick={() => setSalesRange(d)}
                    className={`rounded-md px-2 py-1 font-medium transition ${
                      salesRange === d
                        ? 'bg-brand-500/15 text-brand-200'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {d}d
                  </button>
                ))}
              </div>
            }
          >
            {sales?.series?.some(({ revenue, orders }) => revenue || orders) ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sales.series} margin={{ top: 5, right: 8, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%"   stopColor="#F59E45" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#F59E45" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-slate-200 dark:text-slate-800" />
                  <XAxis
                    dataKey="date"
                    tickFormatter={formatShortDate}
                    tick={{ fontSize: 11, fill: 'currentColor' }}
                    className="text-slate-500 dark:text-slate-400"
                    minTickGap={20}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: 'currentColor' }}
                    className="text-slate-500 dark:text-slate-400"
                    tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v)}
                    width={48}
                  />
                  <Tooltip
                    contentStyle={chartTooltipStyle}
                    labelStyle={{ color: '#e3deed' }}
                    labelFormatter={(d) => formatShortDate(d)}
                    formatter={(value, key) =>
                      key === 'revenue'
                        ? [formatCurrency(value), 'Revenue']
                        : [formatNumber(value), 'Orders']
                    }
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#F59E45" strokeWidth={2} fill="url(#rev)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
                <span className="grid size-10 place-items-center rounded-xl bg-violet-500/10 text-violet-300">
                  <ChartNoAxesCombined size={20} aria-hidden="true" />
                </span>
                <p className="text-sm text-slate-300">No sales recorded for this period.</p>
              </div>
            )}
          </ChartCard>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {formatCurrency(totalSalesRevenue)}
            </span>{' '}
            from {formatNumber(totalSalesOrders)} orders over the last {salesRange} days.
          </p>
        </div>

        <ChartCard title="Order status mix" loading={loading.breakdown} height={205}>
          {orderCount ? (
            <div className="py-2">
              <p className="text-3xl tracking-tight text-white">{formatNumber(orderCount)}</p>
              <p className="text-xs text-slate-400">Total orders</p>
              <div className="my-4 flex h-2 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
                {orderStatuses.map(({ status, count }) => (
                  <span key={status} style={{ flexGrow: count, background: STATUS_COLORS[status] || '#a39ab4' }} />
                ))}
              </div>
              <ul className="space-y-2">
                {orderStatuses.map(({ status, count }) => (
                  <li key={status} className="flex justify-between gap-2 text-sm">
                    <span className="flex items-center gap-2 capitalize text-slate-300">
                      <span className="size-2 rounded-full" style={{ background: STATUS_COLORS[status] || '#a39ab4' }} />
                      {status}
                    </span>
                    <span className="tabular-nums text-white">{formatNumber(count)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-slate-400">
              No orders recorded yet.
            </div>
          )}
        </ChartCard>
      </div>

      {/* Recent orders + Top products */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="card lg:col-span-2">
          <div className="card-header">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-slate-500" />
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Recent orders</h2>
            </div>
            <Link
              to="/orders"
              className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700 dark:text-brand-300"
            >
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="card-body">
            {loading.recent ? (
              <div className="flex justify-center py-6"><Loader label="Loading…" /></div>
            ) : recentOrders.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                No orders yet. Create your first one to see it here.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="table-base">
                  <thead>
                    <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      <th className="py-2 pr-4">Invoice</th>
                      <th className="py-2 pr-4">Customer</th>
                      <th className="py-2 pr-4 text-right">Total</th>
                      <th className="py-2 pr-4">Status</th>
                      <th className="py-2">Payment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {recentOrders.map((o) => (
                      <tr key={o._id}>
                        <td className="py-2.5 pr-4">
                          <Link
                            to={`/orders/${o._id}`}
                            className="font-mono text-xs font-medium text-brand-600 hover:text-brand-700 dark:text-brand-300"
                          >
                            {o.invoiceNumber}
                          </Link>
                        </td>
                        <td className="py-2.5 pr-4">
                          <p className="truncate font-medium text-slate-900 dark:text-slate-100">
                            {o.customerSnapshot?.name || o.customer?.name || '—'}
                          </p>
                        </td>
                        <td className="py-2.5 pr-4 text-right tabular-nums font-medium text-slate-900 dark:text-slate-100">
                          {formatCurrency(o.totalAmount)}
                        </td>
                        <td className="py-2.5 pr-4">
                          <OrderStatusPill status={o.orderStatus} />
                        </td>
                        <td className="py-2.5">
                          <PaymentStatusPill status={o.paymentStatus} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-500" />
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Top sellers (30d)
              </h2>
            </div>
          </div>
          <div className="card-body">
            {loading.top ? (
              <div className="flex justify-center py-6"><Loader label="Loading…" /></div>
            ) : topProducts.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                No sales recorded in the last 30 days.
              </p>
            ) : (
              <ul className="space-y-3">
                {topProducts.map((p, i) => (
                  <li key={p._id} className="flex items-center gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {i + 1}
                    </span>
                    <div className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-md bg-slate-100 dark:bg-slate-800">
                      {p.productImage ? (
                        <img src={resolveImageUrl(p.productImage)} alt={p.productName} className="h-full w-full object-cover" />
                      ) : (
                        <Package className="h-4 w-4 text-slate-400" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                        {p.productName}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {formatNumber(p.units)} sold · {formatCurrency(p.revenue)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Low stock alerts */}
      <div className="mt-6 card">
        <div className="card-header">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Low stock alerts
            </h2>
          </div>
          <Link
            to="/inventory"
            className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700 dark:text-brand-300"
          >
            Manage inventory <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="card-body">
          {loading.low ? (
            <div className="flex justify-center py-6"><Loader label="Loading…" /></div>
          ) : lowStock.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
              No products are currently below their reorder level.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {lowStock.map((p) => {
                const out = (p.stockQuantity || 0) === 0;
                return (
                  <div key={p._id} className="flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-2.5 dark:border-slate-800">
                    <div className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-md bg-slate-100 dark:bg-slate-800">
                      {p.productImage ? (
                        <img src={resolveImageUrl(p.productImage)} alt={p.productName} className="h-full w-full object-cover" />
                      ) : (
                        <Package className="h-5 w-5 text-slate-400" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                        {p.productName}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        <span className={out ? 'font-semibold text-rose-600' : 'font-semibold text-amber-600'}>
                          {formatNumber(p.stockQuantity)}
                        </span>{' '}
                        / {formatNumber(p.reorderLevel)} reorder
                      </p>
                    </div>
                    {out && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-xs font-medium text-rose-700 dark:bg-rose-900/40 dark:text-rose-200">
                        <PackageX className="h-3 w-3" /> Out
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
