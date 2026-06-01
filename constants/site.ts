export type SiteConfig = typeof siteConfig

export const siteConfig = {
  name: "DineFlow",
  description: "Hệ thống đặt bàn và quản lý nhà hàng hiện đại.",
  mainNav: [
    {
      title: "Trang chủ",
      href: "/",
    },
    {
      title: "Menu",
      href: "/menu",
    },
    {
      title: "Đặt bàn",
      href: "/booking",
    },
    {
      title: "Giới thiệu",
      href: "/about",
    },
  ],
  links: {
    twitter: "https://twitter.com/shadcn",
    github: "https://github.com/shadcn/ui",
    docs: "https://ui.shadcn.com",
  },
}
