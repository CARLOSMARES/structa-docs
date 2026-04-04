"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function DIContainerPage() {
  const t = useTranslations('diContainer');
  const locale = useLocale();
  const isSpanish = locale === 'es';

  return (
    <>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>

      <h2>{t('basicContainer')}</h2>

      <CodeBlock
        title="main.ts"
        language="typescript"
        code={`import { Container, Injectable } from '@structa/runtime';

const container = new Container();

@Injectable()
class UserService {
  findAll() {
    return ['user1', 'user2'];
  }
}

container.register(UserService);

const service = container.resolve(UserService);
console.log(service.findAll());`}
      />

      <h2>{t('providers')}</h2>

      <CodeBlock
        title="main.ts"
        language="typescript"
        code={`import { Container } from '@structa/runtime';

const container = new Container();

// Class provider
container.register(ServiceClass);

// Value provider
container.register('API_URL', { useValue: 'https://api.example.com' });

// Factory provider
container.register('Logger', {
  useFactory: () => new LoggerService('info')
});`}
      />

      <h2>{t('scopes')}</h2>

      <CodeBlock
        title="main.ts"
        language="typescript"
        code={`import { Container, Scope } from '@structa/runtime';

const container = new Container();

// Singleton - single instance
container.register(ConfigService, { scope: Scope.SINGLETON });

// Transient - new instance each time
container.register(LoggerService, { scope: Scope.TRANSIENT });

// Request - one per request
container.register(RequestService, { scope: Scope.REQUEST });`}
      />

      <Callout type="info">
        {isSpanish
          ? 'Por defecto, los servicios son singleton en Structa.'
          : 'By default, services are singleton in Structa.'}
      </Callout>

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><Link href={`/${locale}/docs/services`}>{isSpanish ? 'Servicios' : 'Services'}</Link> - {isSpanish ? 'Crea servicios inyectables' : 'Create injectable services'}</li>
        <li><Link href={`/${locale}/docs/modules`}>{isSpanish ? 'Módulos' : 'Modules'}</Link> - {isSpanish ? 'Organiza servicios en módulos' : 'Organize services into modules'}</li>
      </ul>
    </>
  );
}
