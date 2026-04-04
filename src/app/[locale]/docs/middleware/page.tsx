"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function MiddlewarePage() {
  const t = useTranslations('middleware');
  const locale = useLocale();
  const isSpanish = locale === 'es';

  return (
    <>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>

      <Callout type="tip">
        {isSpanish 
          ? 'Crea un middleware rápidamente: '
          : 'Quickly create a middleware: '}
        <code>structa-cli add middleware NombreMiddleware</code>
      </Callout>

      <h2>{t('basicMiddleware')}</h2>

      <CodeBlock
        title="logger.middleware.ts"
        language="typescript"
        code={`import { Injectable, NestMiddleware } from '@structa/runtime';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const { method, url } = req;
    const start = Date.now();
    
    res.on('finish', () => {
      const duration = Date.now() - start;
      console.log(\`\${method} \${url} \${res.statusCode} \${duration}ms\`);
    });
    
    next();
  }
}`}
      />

      <h2>{t('applyingMiddleware')}</h2>

      <CodeBlock
        title="app.module.ts"
        language="typescript"
        code={`import { Module, MiddlewareConsumer } from '@structa/runtime';
import { LoggerMiddleware } from './logger.middleware';

@Module({
  middlewares: (consumer: MiddlewareConsumer) => {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  },
})
export class AppModule {}`}
      />

      <h2>{t('functionalMiddleware')}</h2>

      <CodeBlock
        title="app.module.ts"
        language="typescript"
        code={`import { Module } from '@structa/runtime';

export const TimingMiddleware = (req: any, res: any, next: any) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(\`Request took \${Date.now() - start}ms\`);
  });
  next();
};

@Module({
  middlewares: [TimingMiddleware],
})
export class AppModule {}`}
      />

      <Callout type="info">
        {isSpanish
          ? 'El middleware se ejecuta antes que los controllers y guards.'
          : 'Middleware executes before controllers and guards.'}
      </Callout>

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><Link href={`/${locale}/docs/guards`}>{isSpanish ? 'Guards' : 'Guards'}</Link> - {isSpanish ? 'Protege rutas con autenticación' : 'Protect routes with authentication'}</li>
        <li><Link href={`/${locale}/docs/di-container`}>{isSpanish ? 'Contenedor DI' : 'DI Container'}</Link> - {isSpanish ? 'Profundiza en inyección de dependencias' : 'Deep dive into DI'}</li>
      </ul>
    </>
  );
}
