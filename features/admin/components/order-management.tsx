"use client"

import { useState } from "react"
import {
  AlertCircle,
  CheckCircle2,
  ChefHat,
  ChevronDown,
  Clock,
  DollarSign,
  Eye,
  Package,
  Search,
  ShoppingBag,
  TrendingUp,
  X,
} from "lucide-react"

import { cn } from "@/lib/utils"

// ─── Types ────────────────────────────────────────────────────────────────────

type OrderStatus = "pending" | "preparing" | "completed"

interface OrderItem {
  name: string
  qty: number
  price: number
  note?: string
}

interface Order {
  id: string
  customer: string
  table: string
  items: OrderItem[]
  total: number
  status: OrderStatus
  createdAt: string
  updatedAt: string
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const ORDERS: Order[] = [
  {
    id: "ORD-2401",
    customer: "Alex Johnson",
    table: "Table 05",
    items: [
      { name: "Margherita Pizza", qty: 2, price: 12.99 },
      { name: "Caesar Salad", qty: 1, price: 9.5 },
      { name: "Coca Cola", qty: 2, price: 3.0 },
    ],
    total: 41.48,
    status: "pending",
    createdAt: "2 mins ago",
    updatedAt: "2 mins ago",
  },
  {
    id: "ORD-2400",
    customer: "Sarah Williams",
    table: "Table 12",
    items: [
      { name: "Gourmet Beef Burger", qty: 1, price: 14.5, note: "No onion" },
      { name: "Truffle Pasta", qty: 1, price: 18.0 },
    ],
    total: 32.5,
    status: "preparing",
    createdAt: "15 mins ago",
    updatedAt: "8 mins ago",
  },
  {
    id: "ORD-2399",
    customer: "Michael Chen",
    table: "Table 03",
    items: [
      { name: "Grilled Salmon", qty: 2, price: 22.0 },
      { name: "Tiramisu", qty: 2, price: 8.5 },
    ],
    total: 61.0,
    status: "completed",
    createdAt: "22 mins ago",
    updatedAt: "5 mins ago",
  },
  {
    id: "ORD-2398",
    customer: "Emily Davis",
    table: "Table 08",
    items: [
      { name: "Chicken Wings", qty: 2, price: 11.0 },
      { name: "Tomato Bruschetta", qty: 1, price: 6.5 },
      { name: "Lemonade", qty: 3, price: 4.0 },
    ],
    total: 40.5,
    status: "pending",
    createdAt: "30 mins ago",
    updatedAt: "25 mins ago",
  },
  {
    id: "ORD-2397",
    customer: "James Thompson",
    table: "Table 01",
    items: [{ name: "Pepperoni Pizza", qty: 3, price: 13.99 }],
    total: 41.97,
    status: "completed",
    createdAt: "45 mins ago",
    updatedAt: "30 mins ago",
  },
  {
    id: "ORD-2396",
    customer: "Olivia Martinez",
    table: "Table 09",
    items: [
      { name: "Chocolate Lava Cake", qty: 2, price: 7.5 },
      { name: "Espresso", qty: 2, price: 3.5 },
    ],
    total: 22.0,
    status: "preparing",
    createdAt: "1 hr ago",
    updatedAt: "50 mins ago",
  },
  {
    id: "ORD-2395",
    customer: "Daniel Lee",
    table: "Table 14",
    items: [
      { name: "Truffle Pasta", qty: 1, price: 18.0 },
      { name: "Caesar Salad", qty: 2, price: 9.5 },
    ],
    total: 37.0,
    status: "completed",
    createdAt: "1.5 hrs ago",
    updatedAt: "1 hr ago",
  },
  {
    id: "ORD-2394",
    customer: "Sophia Brown",
    table: "Table 07",
    items: [
      { name: "Gourmet Beef Burger", qty: 2, price: 14.5 },
      { name: "Coca Cola", qty: 2, price: 3.0 },
    ],
    total: 35.0,
    status: "preparing",
    createdAt: "35 mins ago",
    updatedAt: "20 mins ago",
  },
]

const STATUS_OPTIONS = ["All Statuses", "Pending", "Preparing", "Completed"]
const PAGE_SIZE = 8

// ─── Status Config ────────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<
  OrderStatus,
  {
    label: string
    color: string
    bg: string
    border: string
    icon: React.ElementType
    dot: string
  }
> = {
  pending: {
    label: "Pending",
    color: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-200",
    icon: Clock,
    dot: "bg-amber-500",
  },
  preparing: {
    label: "Preparing",
    color: "text-violet-700",
    bg: "bg-violet-50",
    border: "border-violet-200",
    icon: ChefHat,
    dot: "bg-violet-500",
  },
  completed: {
    label: "Completed",
    color: "text-emerald-700",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    icon: Package,
    dot: "bg-emerald-500",
  },
}

// map display label → filter value
const STATUS_LABEL_TO_VALUE: Record<string, string> = {
  "All Statuses": "all",
  Pending: "pending",
  Preparing: "preparing",
  Completed: "completed",
}

// ─── Status Badge ─────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: OrderStatus }) {
  const cfg = STATUS_CONFIG[status]
  const Icon = cfg.icon
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold w-fit",
        cfg.bg,
        cfg.border,
        cfg.color
      )}
    >
      <Icon className="h-3 w-3" />
      {cfg.label}
    </span>
  )
}

// ─── Stat Card ────────────────────────────────────────────────────────────────

function StatCard({
  title,
  value,
  sub,
  icon: Icon,
  iconBg,
  iconColor,
  trend,
}: {
  title: string
  value: string
  sub: string
  icon: React.ElementType
  iconBg: string
  iconColor: string
  trend?: string
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
          <p className="mt-1 text-xs text-gray-400">{sub}</p>
        </div>
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl",
            iconBg
          )}
        >
          <Icon className={cn("h-5 w-5", iconColor)} />
        </div>
      </div>
      {trend && (
        <div className="mt-3 flex items-center gap-1 text-xs font-medium text-emerald-600">
          <TrendingUp className="h-3 w-3" />
          {trend}
        </div>
      )}
    </div>
  )
}

// ─── Select Dropdown ──────────────────────────────────────────────────────────

function SelectDropdown({
  label,
  value,
  options,
  onChange,
  id,
}: {
  label: string
  value: string
  options: string[]
  onChange: (v: string) => void
  id: string
}) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative">
      <button
        id={id}
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700 shadow-sm transition-colors hover:border-gray-300 hover:bg-gray-50"
      >
        <span className="text-gray-400">{label}:</span>
        <span className="font-medium text-gray-800">{value}</span>
        <ChevronDown className="ml-1 h-4 w-4 text-gray-400" />
      </button>
      {open && (
        <div
          className="absolute left-0 z-20 mt-1 w-48 rounded-lg border border-gray-100 bg-white py-1 shadow-lg"
          onMouseLeave={() => setOpen(false)}
        >
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => {
                onChange(opt)
                setOpen(false)
              }}
              className={cn(
                "block w-full px-4 py-2 text-left text-sm transition-colors",
                opt === value
                  ? "bg-blue-50 font-medium text-blue-600"
                  : "text-gray-700 hover:bg-gray-50"
              )}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Status Timeline ──────────────────────────────────────────────────────────

function StatusTimeline({ currentStatus }: { currentStatus: OrderStatus }) {
  const flow: OrderStatus[] = ["pending", "preparing", "completed"]
  const currentIdx = flow.indexOf(currentStatus)

  return (
    <div className="flex items-center gap-2">
      {flow.map((step, idx) => {
        const cfg = STATUS_CONFIG[step]
        const isDone = idx < currentIdx
        const isCurrent = idx === currentIdx
        return (
          <div key={step} className="flex items-center">
            <div
              className={cn(
                "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all",
                isCurrent && `${cfg.bg} ${cfg.color} border ${cfg.border}`,
                isDone && "text-gray-400",
                !isCurrent && !isDone && "text-gray-300"
              )}
            >
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  isCurrent ? cfg.dot : isDone ? "bg-gray-300" : "bg-gray-200"
                )}
              />
              {cfg.label}
            </div>
            {idx < flow.length - 1 && (
              <div
                className={cn(
                  "mx-1.5 h-px w-6",
                  idx < currentIdx ? "bg-gray-300" : "bg-gray-200"
                )}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

// ─── Order Detail Modal ───────────────────────────────────────────────────────

function OrderDetailModal({
  order,
  onClose,
  onStatusChange,
}: {
  order: Order
  onClose: () => void
  onStatusChange: (id: string, status: OrderStatus) => void
}) {
  const subtotal = order.items.reduce((s, i) => s + i.qty * i.price, 0)
  const tax = subtotal * 0.1

  const nextStatusMap: Partial<Record<OrderStatus, OrderStatus>> = {
    pending: "preparing",
    preparing: "completed",
  }
  const nextStatusLabels: Partial<Record<OrderStatus, string>> = {
    pending: "Confirm Order",
    preparing: "Mark as Completed",
  }
  const nextStatus = nextStatusMap[order.status]
  const nextLabel = nextStatusLabels[order.status]

  const btnColors: Partial<Record<OrderStatus, string>> = {
    pending: "bg-violet-500 hover:bg-violet-600",
    preparing: "bg-emerald-500 hover:bg-emerald-600",
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-gray-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-100 px-6 py-5">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold text-gray-900">{order.id}</h2>
              <StatusBadge status={order.status} />
            </div>
            <p className="mt-1 text-sm text-gray-500">
              {order.table} · {order.customer}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Status Timeline */}
        <div className="border-b border-gray-100 px-6 py-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Order Progress
          </p>
          <StatusTimeline currentStatus={order.status} />
        </div>

        {/* Items */}
        <div className="px-6 py-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Items Ordered
          </p>
          <div className="space-y-2.5">
            {order.items.map((item, i) => (
              <div key={i} className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded bg-blue-50 text-xs font-bold text-blue-600">
                      {item.qty}
                    </span>
                    {item.name}
                  </p>
                  {item.note && (
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-amber-600">
                      <AlertCircle className="h-3 w-3" />
                      {item.note}
                    </p>
                  )}
                </div>
                <span className="text-sm font-medium text-gray-700">
                  ${(item.qty * item.price).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="mt-4 space-y-1.5 border-t border-dashed border-gray-200 pt-4">
            <div className="flex justify-between text-sm text-gray-500">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-500">
              <span>Tax (10%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-gray-900">
              <span>Total</span>
              <span>${(subtotal + tax).toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 border-t border-gray-100 px-6 py-4">
          {nextStatus && nextLabel ? (
            <>
              <button
                onClick={onClose}
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onStatusChange(order.id, nextStatus)
                  onClose()
                }}
                className={cn(
                  "flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-colors",
                  btnColors[order.status]
                )}
              >
                <CheckCircle2 className="h-4 w-4" />
                {nextLabel}
              </button>
            </>
          ) : (
            <button
              onClick={onClose}
              className="flex-1 rounded-lg bg-gray-100 px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-200"
            >
              Close
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Pagination ───────────────────────────────────────────────────────────────

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number
  totalPages: number
  onPageChange: (p: number) => void
}) {
  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Previous
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={cn(
            "h-9 w-9 rounded-lg text-sm font-medium transition-colors",
            page === currentPage
              ? "bg-blue-500 text-white shadow-sm"
              : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
          )}
        >
          {page}
        </button>
      ))}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
      </button>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function OrderManagement() {
  const [orders, setOrders] = useState<Order[]>(ORDERS)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("All Statuses")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  // Stats
  const pendingCount = orders.filter((o) => o.status === "pending").length
  const preparingCount = orders.filter((o) => o.status === "preparing").length
  const completedCount = orders.filter((o) => o.status === "completed").length
  const todayRevenue = orders
    .filter((o) => o.status === "completed")
    .reduce((s, o) => s + o.total, 0)

  // Filter
  const filtered = orders.filter((o) => {
    const q = search.toLowerCase()
    const matchSearch =
      !search ||
      o.id.toLowerCase().includes(q) ||
      o.customer.toLowerCase().includes(q) ||
      o.table.toLowerCase().includes(q)
    const sv = STATUS_LABEL_TO_VALUE[statusFilter] ?? "all"
    const matchStatus = sv === "all" || o.status === sv
    return matchSearch && matchStatus
  })

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paged = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  const handleStatusChange = (id: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id ? { ...o, status: newStatus, updatedAt: "Just now" } : o
      )
    )
    if (selectedOrder?.id === id) {
      setSelectedOrder((prev) => (prev ? { ...prev, status: newStatus } : null))
    }
  }

  return (
    <div className="flex-1 bg-[#f0f2f5] p-8">
      {/* Page Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Order Management</h1>
          <p className="mt-1 text-sm text-gray-500">
            Track and manage all customer orders in real time
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5">
          <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
          <span className="text-sm font-semibold text-amber-700">
            {pendingCount + preparingCount} active orders
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="mb-6 grid grid-cols-4 gap-4">
        <StatCard
          title="Total Orders Today"
          value={String(orders.length)}
          sub="Across all tables"
          icon={ShoppingBag}
          iconBg="bg-blue-50"
          iconColor="text-blue-500"
          trend="+12% from yesterday"
        />
        <StatCard
          title="Pending"
          value={String(pendingCount)}
          sub="Awaiting confirmation"
          icon={Clock}
          iconBg="bg-amber-50"
          iconColor="text-amber-500"
        />
        <StatCard
          title="Preparing"
          value={String(preparingCount)}
          sub="Kitchen is working on it"
          icon={ChefHat}
          iconBg="bg-violet-50"
          iconColor="text-violet-500"
        />
        <StatCard
          title="Completed"
          value={String(completedCount)}
          sub={`Revenue: $${todayRevenue.toFixed(0)}`}
          icon={DollarSign}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-500"
          trend="+8.3% from yesterday"
        />
      </div>

      {/* Table Card */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        {/* Toolbar */}
        <div className="flex items-center gap-3 border-b border-gray-100 px-6 py-4">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              id="order-search-input"
              type="text"
              placeholder="Search by order ID, customer, table..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setCurrentPage(1)
              }}
              className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-800 placeholder-gray-400 shadow-sm outline-none transition-colors focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <SelectDropdown
            id="status-filter"
            label="Status"
            value={statusFilter}
            options={STATUS_OPTIONS}
            onChange={(v) => {
              setStatusFilter(v)
              setCurrentPage(1)
            }}
          />

          <span className="ml-auto text-sm text-gray-400">
            {filtered.length} order{filtered.length !== 1 ? "s" : ""} found
          </span>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-[2fr_2fr_1.5fr_2fr_1.5fr_1.5fr] border-b border-gray-100 bg-gray-50/60 px-6 py-3">
          {["Order ID", "Customer", "Table", "Status", "Total", "Actions"].map(
            (h) => (
              <span
                key={h}
                className={cn(
                  "text-xs font-semibold uppercase tracking-wider text-gray-500",
                  h === "Actions" && "text-right"
                )}
              >
                {h}
              </span>
            )
          )}
        </div>

        {/* Rows */}
        {paged.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="text-4xl">🛒</span>
            <p className="mt-3 text-sm font-medium text-gray-500">
              No orders found
            </p>
            <p className="text-xs text-gray-400">Try adjusting your filters</p>
          </div>
        ) : (
          paged.map((order, idx) => (
            <div
              key={order.id}
              className={cn(
                "grid grid-cols-[2fr_2fr_1.5fr_2fr_1.5fr_1.5fr] items-center px-6 py-4 transition-colors duration-100 hover:bg-gray-50/70",
                idx !== paged.length - 1 && "border-b border-gray-100"
              )}
            >
              {/* Order ID + time */}
              <div>
                <p className="text-sm font-bold text-gray-900">{order.id}</p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-gray-400">
                  <Clock className="h-3 w-3" />
                  {order.createdAt}
                </p>
                <p className="mt-0.5 text-xs text-gray-400">
                  {order.items.length} item{order.items.length !== 1 ? "s" : ""}
                </p>
              </div>

              {/* Customer */}
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 text-xs font-bold text-white">
                  {order.customer.charAt(0)}
                </div>
                <p className="truncate text-sm font-medium text-gray-800">
                  {order.customer}
                </p>
              </div>

              {/* Table */}
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full bg-blue-400" />
                <span className="text-sm text-gray-700">{order.table}</span>
              </div>

              {/* Status */}
              <StatusBadge status={order.status} />

              {/* Total */}
              <p className="text-sm font-bold text-gray-900">
                ${order.total.toFixed(2)}
              </p>

              {/* Actions */}
              <div className="flex items-center justify-end gap-2">
                <button
                  id={`view-order-${order.id}`}
                  onClick={() => setSelectedOrder(order)}
                  title="View details"
                  className="rounded-lg border border-gray-200 p-2 text-gray-500 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                >
                  <Eye className="h-4 w-4" />
                </button>
                {order.status === "pending" && (
                  <button
                    id={`quick-confirm-${order.id}`}
                    onClick={() => handleStatusChange(order.id, "preparing")}
                    title="Quick confirm"
                    className="rounded-lg border border-violet-200 bg-violet-50 p-2 text-violet-600 transition-colors hover:bg-violet-100"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))
        )}

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-gray-100 px-6 py-4">
          <p className="text-sm text-gray-500">
            Showing{" "}
            {filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1}–
            {Math.min(currentPage * PAGE_SIZE, filtered.length)} of{" "}
            {filtered.length} orders
          </p>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <OrderDetailModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  )
}
