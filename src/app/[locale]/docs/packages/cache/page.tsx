"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function CachePage() {
  const t = useTranslations('cache');
  const locale = useLocale();
  const isSpanish = locale === 'es';

  return (
    <>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>

      <Callout type="tip">
        {isSpanish 
          ? 'Instala el paquete: '
          : 'Install the package: '}
        <code>structa add @structa/cache</code>
      </Callout>

      <h2>{t('drivers')}</h2>

      <CodeBlock
        title="Memory Driver"
        language="javascript"
        code={`import { createCacheService } from '@structa/cache';

const cache = createCacheService({ driver: 'memory' });

// Set cache
await cache.set('user:1', { id: 1, name: 'John' }, 3600);

// Get cache
const user = await cache.get('user:1');

// Check exists
const exists = await cache.has('user:1');

// Delete
await cache.delete('user:1');`}
      />

      <CodeBlock
        title="Redis Driver"
        language="javascript"
        code={`import { createCacheService } from '@structa/cache';

const cache = createCacheService({
  driver: 'redis',
  connectionString: 'redis://localhost:6379'
});`}
      />

      <h2>Cache Service API</h2>

      <div className="grid gap-3 my-4">
        <div className="p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">cache.get(key)</code>
          <span className="text-zinc-400 ml-2">{isSpanish ? 'Obtener valor' : 'Get value'}</span>
        </div>
        <div className="p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">cache.set(key, value, ttl)</code>
          <span className="text-zinc-400 ml-2">{isSpanish ? 'Establecer valor (TTL en segundos)' : 'Set value (TTL in seconds)'}</span>
        </div>
        <div className="p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">cache.delete(key)</code>
          <span className="text-zinc-400 ml-2">{isSpanish ? 'Eliminar clave' : 'Delete key'}</span>
        </div>
        <div className="p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">cache.clear()</code>
          <span className="text-zinc-400 ml-2">{isSpanish ? 'Limpiar todo' : 'Clear all'}</span>
        </div>
        <div className="p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">cache.getOrSet(key, factory, ttl)</code>
          <span className="text-zinc-400 ml-2">{isSpanish ? 'Obtener o calcular y cachear' : 'Get or compute and cache'}</span>
        </div>
      </div>

      <CodeBlock
        title="Example: Caching Database Queries"
        language="javascript"
        code={`async function getUserWithCache(userId) {
  const cacheKey = 'user:${userId}';
  
  const cached = await cache.get(cacheKey);
  if (cached) return cached;
  
  const user = await db.users.findById(userId);
  await cache.set(cacheKey, user, 3600);
  
  return user;
}`}
      />

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><Link href={`/${locale}/docs/packages/queue`}>{isSpanish ? 'Cola' : 'Queue'}</Link> - {isSpanish ? 'Procesa trabajos en segundo plano' : 'Process background jobs'}</li>
        <li><Link href={`/${locale}/docs/packages/mail`}>{isSpanish ? 'Correo' : 'Mail'}</Link> - {isSpanish ? 'Envía correos electrónicos' : 'Send emails'}</li>
      </ul>
    </>
  );
}
