export interface NavItem {
  key: string;
  href: string;
  children?: NavItem[];
}

export const docsNavigation: NavItem[] = [
  {
    key: "introduction",
    href: "/docs",
  },
  {
    key: "firstSteps",
    href: "/docs/first-steps",
    children: [
      { key: "installation", href: "/docs/first-steps/installation" },
      { key: "quickStart", href: "/docs/first-steps/quick-start" },
    ],
  },
  {
    key: "cli",
    href: "/docs/cli",
  },
  {
    key: "dsl",
    href: "/docs/dsl",
  },
  {
    key: "controllers",
    href: "/docs/controllers",
  },
  {
    key: "services",
    href: "/docs/services",
  },
  {
    key: "modules",
    href: "/docs/modules",
  },
  {
    key: "guards",
    href: "/docs/guards",
  },
  {
    key: "middleware",
    href: "/docs/middleware",
  },
  {
    key: "diContainer",
    href: "/docs/di-container",
  },
  {
    key: "deployment",
    href: "/docs/deployment",
  },
  {
    key: "websockets",
    href: "/docs/websockets",
  },
  {
    key: "graphql",
    href: "/docs/graphql",
  },
  {
    key: "swagger",
    href: "/docs/swagger",
  },
  {
    key: "testing",
    href: "/docs/testing",
  },
  {
    key: "packages",
    href: "/docs/packages",
    children: [
      { key: "orm", href: "/docs/packages/orm" },
      { key: "validation", href: "/docs/packages/validation" },
      { key: "cache", href: "/docs/packages/cache" },
      { key: "queue", href: "/docs/packages/queue" },
      { key: "mail", href: "/docs/packages/mail" },
    ],
  },
];
