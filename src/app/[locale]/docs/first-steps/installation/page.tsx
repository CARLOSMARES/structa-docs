"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function InstallationPage() {
  const t = useTranslations('installation');
  const locale = useLocale();
  const isSpanish = locale === 'es';

  return (
    <>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>

      <h2>{t('prerequisites')}</h2>
      <ul>
        <li>Node.js 18.0 o superior</li>
        <li>npm, yarn o pnpm</li>
        <li>TypeScript 5.0+</li>
      </ul>

      <h2>{t('installCLI')}</h2>

      <CodeBlock
        language="bash"
        code={`# Install globally
npm install -g @structa/cli

# Or use npx
npx @structa/cli init my-project`}
      />

      <h2>{t('createProject')}</h2>

      <CodeBlock
        language="bash"
        code={`# Create new project
structa new my-api

# Navigate to project
cd my-api

# Install dependencies
npm install

# Start development server
npm run dev`}
      />

      <h2>{t('projectStructure')}</h2>

      <CodeBlock
        language="bash"
        code={`my-api/
├── src/
│   ├── app.module.ts
│   └── main.ts
├── package.json
└── tsconfig.json`}
      />

      <h2>{t('manualSetup')}</h2>

      <CodeBlock
        language="bash"
        code={`# Create directory
mkdir my-api && cd my-api
npm init -y

# Install dependencies
npm install @structa/runtime @structa/decorators

# Install dev dependencies
npm install -D typescript ts-node @types/node`}
      />

      <Callout type="info">
        {isSpanish
          ? 'El CLI de Structa configura TypeScript automáticamente.'
          : 'Structa CLI automatically sets up TypeScript.'}
      </Callout>

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><Link href={`/${locale}/docs/first-steps/quick-start`}>{isSpanish ? 'Quick Start' : 'Quick Start'}</Link> - {isSpanish ? 'Crea tu primera API' : 'Create your first API'}</li>
        <li><Link href={`/${locale}/docs/controllers`}>{isSpanish ? 'Controladores' : 'Controllers'}</Link> - {isSpanish ? 'Aprende sobre rutas' : 'Learn about routing'}</li>
      </ul>
    </>
  );
}
