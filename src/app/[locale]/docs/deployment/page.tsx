"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function DeploymentPage() {
  const t = useTranslations('deployment');
  const locale = useLocale();
  const isSpanish = locale === 'es';

  return (
    <>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>

      <h2>{t('build')}</h2>

      <CodeBlock
        title="package.json"
        language="json"
        code={`{
  "scripts": {
    "build": "structa build",
    "start": "node dist/main.js",
    "start:prod": "NODE_ENV=production node dist/main.js"
  }
}`}
      />

      <h2>{t('environment')}</h2>

      <CodeBlock
        title=".env"
        language="bash"
        code={`NODE_ENV=production
PORT=3000
DATABASE_URL=postgres://user:pass@host:5432/mydb
JWT_SECRET=your-production-secret`}
      />

      <h2>{t('pm2')}</h2>

      <CodeBlock
        title="ecosystem.config.js"
        language="javascript"
        code={`module.exports = {
  apps: [{
    name: 'structa-app',
    script: 'dist/main.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'development'
    },
    env_production: {
      NODE_ENV: 'production'
    }
  }]
};`}
      />

      <h2>{t('docker')}</h2>

      <CodeBlock
        title="Dockerfile"
        language="dockerfile"
        code={`FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
ENV NODE_ENV=production
CMD ["node", "dist/main.js"]`}
      />

      <Callout type="warning">
        {isSpanish
          ? 'Nunca expongas secretos en el código. Usa variables de entorno.'
          : 'Never expose secrets in code. Use environment variables.'}
      </Callout>

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><Link href={`/${locale}/docs/cli`}>{isSpanish ? 'CLI' : 'CLI'}</Link> - {isSpanish ? 'Referencia de comandos' : 'Command reference'}</li>
        <li><Link href={`/${locale}/docs/websockets`}>{isSpanish ? 'WebSockets' : 'WebSockets'}</Link> - {isSpanish ? 'Conexiones en tiempo real' : 'Real-time connections'}</li>
      </ul>
    </>
  );
}
