"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function ServicesPage() {
  const t = useTranslations('services');
  const locale = useLocale();
  const isSpanish = locale === 'es';

  return (
    <>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>

      <Callout type="tip">
        {isSpanish 
          ? 'Crea un servicio rápidamente: '
          : 'Quickly create a service: '}
        <code>structa-cli add service NombreService</code>
      </Callout>

      <h2>{t('basicService')}</h2>

      <CodeBlock
        title="users.service.ts"
        language="typescript"
        code={`import { Injectable } from '@structa/runtime';

@Injectable()
export class UsersService {
  private users = [
    { id: 1, name: 'John', email: 'john@example.com' },
    { id: 2, name: 'Jane', email: 'jane@example.com' },
  ];

  findAll() {
    return this.users;
  }

  findOne(id: number) {
    return this.users.find(user => user.id === id);
  }

  create(data: { name: string; email: string }) {
    const newUser = { id: this.users.length + 1, ...data };
    this.users.push(newUser);
    return newUser;
  }
}`}
      />

      <h2>{t('dependencyInjection')}</h2>

      <CodeBlock
        title="users.service.ts"
        language="typescript"
        code={`import { Injectable } from '@structa/runtime';
import { DatabaseService } from './database.service';

@Injectable()
export class UsersService {
  constructor(
    private readonly database: DatabaseService,
  ) {}

  async findAll() {
    return this.database.query('SELECT * FROM users');
  }

  async findOne(id: number) {
    const results = await this.database.query(
      'SELECT * FROM users WHERE id = ?',
      [id]
    );
    return results[0];
  }
}`}
      />

      <Callout type="info">
        {isSpanish 
          ? 'Los servicios se injectan automaticamente en controladores y otros servicios.'
          : 'Services are automatically injected into controllers and other services when declared as constructor parameters.'}
      </Callout>

      <h2>{t('asyncServices')}</h2>

      <CodeBlock
        title="cache.service.ts"
        language="typescript"
        code={`import { Injectable } from '@structa/runtime';

@Injectable()
export class CacheService {
  private cache = new Map<string, { data: any; expiry: number }>();

  async get<T>(key: string): Promise<T | null> {
    const entry = this.cache.get(key);
    if (!entry) return null;
    
    if (Date.now() > entry.expiry) {
      this.cache.delete(key);
      return null;
    }
    
    return entry.data as T;
  }

  async set(key: string, data: any, ttlSeconds: number = 3600): Promise<void> {
    this.cache.set(key, {
      data,
      expiry: Date.now() + ttlSeconds * 1000,
    });
  }
}`}
      />

      <h2>{t('serviceScopes')}</h2>

      <CodeBlock
        title="request.service.ts"
        language="typescript"
        code={`import { Injectable, Scope } from '@structa/runtime';

// Singleton (default)
@Injectable()
export class ConfigService {
  private config = { /* ... */ };
}

// Request scope - new instance per request
@Injectable({ scope: Scope.REQUEST })
export class RequestService {
  constructor() {
    this.requestId = Math.random().toString(36).substring(7);
  }
}`}
      />

      <Callout type="warning">
        {isSpanish
          ? 'Los proveedores con ambito de solicitud pueden afectar el rendimiento.'
          : 'Request-scoped providers are created per request and may impact performance. Use them only when necessary.'}
      </Callout>

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><Link href={`/${locale}/docs/modules`}>{isSpanish ? 'Modulos' : 'Modules'}</Link> - {isSpanish ? 'Organiza servicios en modulos' : 'Organize services into modules'}</li>
        <li><Link href={`/${locale}/docs/di-container`}>{isSpanish ? 'Contenedor DI' : 'DI Container'}</Link> - {isSpanish ? 'Profundiza en inyeccion de dependencias' : 'Deep dive into DI'}</li>
      </ul>
    </>
  );
}
