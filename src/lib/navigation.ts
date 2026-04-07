export interface NavItem {
  key: string;
  href: string;
  children?: NavItem[];
}

export const docsNavigation: NavItem[] = [
  {
    key: "sidebar.introduction",
    href: "/docs",
  },
  {
    key: "sidebar.firstSteps",
    href: "/docs/first-steps",
    children: [
      { key: "sidebar.installation", href: "/docs/first-steps/installation" },
      { key: "sidebar.quickStart", href: "/docs/first-steps/quick-start" },
    ],
  },
  {
    key: "sidebar.cli",
    href: "/docs/cli",
  },
  {
    key: "sidebar.dsl",
    href: "/docs/dsl",
  },
  {
    key: "sidebar.controllers",
    href: "/docs/controllers",
  },
  {
    key: "sidebar.services",
    href: "/docs/services",
  },
  {
    key: "sidebar.modules",
    href: "/docs/modules",
  },
  {
    key: "sidebar.guards",
    href: "/docs/guards",
  },
  {
    key: "sidebar.middleware",
    href: "/docs/middleware",
  },
  {
    key: "sidebar.diContainer",
    href: "/docs/di-container",
  },
  {
    key: "sidebar.deployment",
    href: "/docs/deployment",
  },
  {
    key: "sidebar.websockets",
    href: "/docs/websockets",
  },
  {
    key: "sidebar.graphql",
    href: "/docs/graphql",
  },
  {
    key: "sidebar.swagger",
    href: "/docs/swagger",
  },
  {
    key: "sidebar.testing",
    href: "/docs/testing",
  },
  {
    key: "sidebar.packages",
    href: "/docs/packages",
    children: [
      { key: "sidebar.orm", href: "/docs/packages/orm" },
      { key: "sidebar.validation", href: "/docs/packages/validation" },
      { key: "sidebar.cache", href: "/docs/packages/cache" },
      { key: "sidebar.queue", href: "/docs/packages/queue" },
      { key: "sidebar.mail", href: "/docs/packages/mail" },
    ],
  },
];
