# 🍽️ DineFlow

Hệ thống đặt bàn và quản lý nhà hàng xây dựng bằng **Next.js 13 (App Router)**, **Tailwind CSS**, **Radix UI** và kiến trúc **feature-based**.

---

## 📦 Tech Stack

| Công nghệ | Phiên bản | Vai trò |
|---|---|---|
| Next.js | ^13.4.8 | Framework chính (App Router) |
| React | ^18.2.0 | UI Library |
| TypeScript | ^4.9.5 | Type safety |
| Tailwind CSS | ^3.3.2 | Styling |
| Radix UI Slot | ^1.0.2 | Primitive UI components |
| class-variance-authority | ^0.4.0 | Quản lý variant cho component |
| tailwind-merge | ^1.13.2 | Merge Tailwind classes an toàn |
| next-themes | ^0.2.1 | Dark / Light mode |
| lucide-react | 0.105.0-alpha.4 | Icon library |
| sharp | ^0.31.3 | Image optimization |

---

## 🚀 Khởi động dự án

```bash
npm install          # Cài dependencies
npm run dev          # Dev server → http://localhost:3000
npm run build        # Build production
npm run preview      # Build + chạy production
npm run typecheck    # Kiểm tra TypeScript
npm run lint         # Kiểm tra ESLint
npm run lint:fix     # Tự fix ESLint
npm run format:write # Format code với Prettier
npm run format:check # Kiểm tra format (không sửa)
```

---

## 🗂️ Cấu trúc thư mục

```
Web_DineFlow/
├── app/                        # Next.js App Router — Tất cả TRANG viết ở đây
│   ├── globals.css             # CSS variables (design tokens) + global styles
│   ├── layout.tsx              # Root layout bao toàn bộ app
│   └── page.tsx                # Trang chủ (route: /)
│
├── components/                 # Shared UI components — dùng được ở nhiều nơi
│   ├── ui/                     # UI primitives (Button, Input, Card, ...)
│   │   └── button.tsx
│   ├── icons.tsx               # Tập hợp tất cả icons của project
│   ├── main-nav.tsx            # Navigation bar chính
│   ├── site-header.tsx         # Header toàn site
│   ├── tailwind-indicator.tsx  # Hiển thị breakpoint hiện tại (chỉ dev)
│   ├── theme-provider.tsx      # Provider cho Dark/Light mode
│   └── theme-toggle.tsx        # Nút chuyển dark mode
│
├── constants/                  # Hằng số toàn ứng dụng
│   ├── site.ts                 # Tên site, mô tả, nav links, external links
│   └── routes.ts               # Tất cả route paths (ROUTES.MENU, ...)
│
├── features/                   # Feature modules — Mỗi nhóm chức năng là 1 thư mục
│   ├── admin/                  # Chức năng dành cho Admin (quản lý nhà hàng)
│   └── user/                   # Chức năng dành cho User (khách hàng)
│
├── lib/                        # Utility functions & helpers
│   ├── fonts.ts                # Khai báo Google Fonts
│   └── utils.ts                # cn() — merge Tailwind classes
│
├── types/                      # TypeScript types toàn cục (dùng ở nhiều nơi)
│   └── nav.ts                  # NavItem type
│
├── config/                     # Cấu hình bổ sung
├── styles/                     # (Global styles bổ sung nếu cần)
├── public/                     # Static assets (ảnh, favicon, ...)
│
├── tailwind.config.js          # Cấu hình Tailwind CSS + design tokens
├── next.config.mjs             # Cấu hình Next.js
├── tsconfig.json               # Cấu hình TypeScript
├── .eslintrc.json              # Cấu hình ESLint
└── prettier.config.js          # Cấu hình Prettier
```

---

## 🧩 Kiến trúc Feature-based

`features/` được chia theo **role** người dùng:

```
features/
├── admin/          # Quản trị viên nhà hàng
│   ├── components/ # UI components chỉ dùng trong admin
│   ├── hooks/      # Custom hooks (logic, state)
│   └── types/      # TypeScript types & interfaces
│
└── user/           # Khách hàng đặt bàn
    ├── components/ # UI components chỉ dùng cho user
    ├── hooks/      # Custom hooks
    └── types/      # TypeScript types & interfaces
```

### Cấu trúc chuẩn cho mỗi feature / sub-feature

```
features/[role]/[ten-feature]/
├── components/   # UI components của feature
├── hooks/        # Custom hooks (useXxx)
└── types/
    └── index.ts  # Export tất cả types
```

---

## 📄 Hướng dẫn viết TRANG mới

Next.js 13 App Router dùng **file-based routing**. Mỗi thư mục trong `app/` là một route.

### Ví dụ: Tạo trang `/menu`

**1. Tạo file:**
```
app/menu/page.tsx
```

**2. Viết nội dung:**
```tsx
// app/menu/page.tsx
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Menu",
  description: "Xem thực đơn đầy đủ của DineFlow",
}

export default function MenuPage() {
  return (
    <section className="container py-10">
      <h1 className="text-3xl font-extrabold">Thực đơn</h1>
      {/* Import components từ features/user/menu/components/ */}
    </section>
  )
}
```

**3. Thêm vào navigation** (`constants/site.ts`):
```ts
mainNav: [
  { title: "Menu", href: "/menu" }, // ← thêm vào đây
]
```

---

### Khi nào dùng `"use client"`?

Mặc định mọi file trong `app/` là **Server Component**. Thêm `"use client"` khi:

| Cần dùng | Ví dụ |
|---|---|
| React hooks | `useState`, `useEffect`, `useRef` |
| Event handlers | `onClick`, `onChange`, `onSubmit` |
| Browser APIs | `localStorage`, `window`, `document` |
| Custom hooks client-side | `useBooking`, `useAuth` |

### Dynamic routes

```
app/menu/[id]/page.tsx  →  /menu/abc123
```

```tsx
export default function MenuDetailPage({ params }: { params: { id: string } }) {
  return <div>Món ăn ID: {params.id}</div>
}
```

### Route groups (layout riêng)

```
app/(dashboard)/layout.tsx   # Layout riêng cho khu vực dashboard
app/(dashboard)/orders/page.tsx
app/(dashboard)/tables/page.tsx
```

---

## 🔧 Hướng dẫn thêm FEATURE mới

### Ví dụ: Thêm chức năng `reviews` (đánh giá nhà hàng) cho user

**Bước 1** — Tạo cấu trúc thư mục:
```
features/user/reviews/
├── components/
│   └── ReviewCard.tsx
├── hooks/
│   └── useReviews.ts
└── types/
    └── index.ts
```

**Bước 2** — Định nghĩa types (`features/user/reviews/types/index.ts`):
```ts
export interface Review {
  id: string
  customerId: string
  customerName: string
  rating: number        // 1–5
  comment: string
  createdAt: string
}
```

**Bước 3** — Viết hook (`features/user/reviews/hooks/useReviews.ts`):
```ts
"use client"
import { useState } from "react"
import type { Review } from "@/features/user/reviews/types"

export function useReviews() {
  const [reviews, setReviews] = useState<Review[]>([])
  // logic fetch, submit review...
  return { reviews }
}
```

**Bước 4** — Viết component (`features/user/reviews/components/ReviewCard.tsx`):
```tsx
import type { Review } from "@/features/user/reviews/types"

export function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="rounded-lg border bg-card p-4">
      <p className="font-semibold">{review.customerName}</p>
      <p className="text-sm text-muted-foreground">{review.comment}</p>
    </div>
  )
}
```

**Bước 5** — Dùng trong trang (`app/reviews/page.tsx`):
```tsx
import { ReviewCard } from "@/features/user/reviews/components/ReviewCard"
```

---

## 🔒 Quy tắc: Feature vs Shared Component

| Đặt ở `features/[role]/[name]/components/` | Đặt ở `components/` |
|---|---|
| Chỉ dùng trong 1 feature | Dùng ở nhiều feature / trang |
| `MenuCard`, `BookingForm`, `OrderRow` | `SiteHeader`, `Button`, `Icons` |
| Gắn liền với business logic | Thuần UI, không có business logic |

---

## 🔧 Hướng dẫn `constants/`

### `constants/site.ts` — Cấu hình site

```ts
export const siteConfig = {
  name: "DineFlow",
  description: "Hệ thống đặt bàn và quản lý nhà hàng hiện đại.",
  mainNav: [
    { title: "Trang chủ", href: "/" },
    { title: "Menu",      href: "/menu" },
    { title: "Đặt bàn",  href: "/booking" },
    { title: "Giới thiệu", href: "/about" },
  ],
  links: {
    github: "https://github.com/...",
  },
}
```

### `constants/routes.ts` — Route constants

Luôn dùng `ROUTES` thay vì hard-code string:

```ts
import { ROUTES } from "@/constants/routes"

// ✅ Đúng
<Link href={ROUTES.MENU}>Menu</Link>
<Link href={ROUTES.MENU_DETAIL("abc123")}>Chi tiết</Link>
<Link href={ROUTES.DASHBOARD}>Dashboard</Link>

// ❌ Sai
<Link href="/menu">Menu</Link>
```

**Danh sách routes hiện có:**

```ts
export const ROUTES = {
  // Public
  HOME:             "/",
  MENU:             "/menu",
  MENU_DETAIL:      (id: string) => `/menu/${id}`,
  BOOKING:          "/booking",
  ABOUT:            "/about",
  CONTACT:          "/contact",

  // Auth
  LOGIN:            "/login",
  REGISTER:         "/register",

  // Dashboard (admin)
  DASHBOARD:        "/dashboard",
  DASHBOARD_ORDERS: "/dashboard/orders",
  DASHBOARD_MENU:   "/dashboard/menu",
  DASHBOARD_TABLES: "/dashboard/tables",
  DASHBOARD_SETTINGS: "/dashboard/settings",
} as const
```

---

## 🎨 Design System

Màu sắc định nghĩa trong `app/globals.css` dưới dạng CSS variables, mapping sang Tailwind:

| Token Tailwind | CSS Variable | Mô tả |
|---|---|---|
| `bg-background` | `--background` | Nền chính của trang |
| `text-foreground` | `--foreground` | Màu chữ chính |
| `bg-primary` | `--primary` | Màu chủ đạo (CTA, nút chính) |
| `text-primary-foreground` | `--primary-foreground` | Chữ trên nền primary |
| `bg-card` | `--card` | Nền card / panel |
| `text-muted-foreground` | `--muted-foreground` | Chữ phụ, mờ |
| `bg-accent` | `--accent` | Hover / active state |
| `border-border` | `--border` | Viền |
| `bg-destructive` | `--destructive` | Màu nguy hiểm (xóa, lỗi) |
| `ring-ring` | `--ring` | Focus ring |

### Dark mode

Dark mode được xử lý tự động qua `next-themes`. Mỗi CSS variable có giá trị riêng trong `:root` (light) và `.dark` (dark).

---

## 📁 Quy ước Import

```ts
// ✅ Đúng — dùng @/ alias (path absolute)
import { Button }       from "@/components/ui/button"
import { Icons }        from "@/components/icons"
import { siteConfig }   from "@/constants/site"
import { ROUTES }       from "@/constants/routes"
import { cn }           from "@/lib/utils"
import { MenuCard }     from "@/features/user/menu/components/MenuCard"
import { useBooking }   from "@/features/user/booking/hooks/useBooking"
import type { MenuItem } from "@/features/user/menu/types"

// ❌ Sai — không dùng relative path
import { Button } from "../../components/ui/button"
```

---

## 📋 Danh sách trang cần xây dựng

### Public (User)

| Trang | Route | File |
|---|---|---|
| Trang chủ | `/` | `app/page.tsx` |
| Thực đơn | `/menu` | `app/menu/page.tsx` |
| Chi tiết món ăn | `/menu/[id]` | `app/menu/[id]/page.tsx` |
| Đặt bàn | `/booking` | `app/booking/page.tsx` |
| Giới thiệu | `/about` | `app/about/page.tsx` |
| Liên hệ | `/contact` | `app/contact/page.tsx` |

### Auth

| Trang | Route | File |
|---|---|---|
| Đăng nhập | `/login` | `app/login/page.tsx` |
| Đăng ký | `/register` | `app/register/page.tsx` |

### Admin Dashboard

| Trang | Route | File |
|---|---|---|
| Tổng quan | `/dashboard` | `app/dashboard/page.tsx` |
| Quản lý đơn hàng | `/dashboard/orders` | `app/dashboard/orders/page.tsx` |
| Quản lý thực đơn | `/dashboard/menu` | `app/dashboard/menu/page.tsx` |
| Quản lý bàn | `/dashboard/tables` | `app/dashboard/tables/page.tsx` |
| Cài đặt | `/dashboard/settings` | `app/dashboard/settings/page.tsx` |

---

## 🛠️ Scripts

```bash
npm run dev           # Dev server → localhost:3000
npm run build         # Build production
npm run start         # Chạy production server
npm run preview       # Build + start (kiểm tra production local)
npm run lint          # Kiểm tra ESLint
npm run lint:fix      # Tự fix ESLint
npm run typecheck     # Kiểm tra TypeScript (tsc --noEmit)
npm run format:write  # Format toàn bộ file .ts/.tsx/.mdx với Prettier
npm run format:check  # Kiểm tra format (không sửa file)
```

---

## 📐 Code Conventions

### Đặt tên

| Loại | Convention | Ví dụ |
|---|---|---|
| Component | PascalCase | `ReviewCard`, `BookingForm` |
| Hook | camelCase + `use` prefix | `useReviews`, `useBooking` |
| Utility | camelCase | `formatDate`, `cn` |
| Type / Interface | PascalCase | `MenuItem`, `BookingFormData` |
| Constants | UPPER_SNAKE_CASE | `ROUTES`, `siteConfig` |
| File component | PascalCase | `ReviewCard.tsx` |
| File hook/util | camelCase | `useReviews.ts`, `utils.ts` |

### Thứ tự import

Prettier + `@ianvs/prettier-plugin-sort-imports` tự động sắp xếp:
1. React / Next.js
2. Third-party libraries
3. Internal paths (`@/...`)
4. Types (`import type`)

---

*Cập nhật lần cuối: Tháng 6 / 2026*
