"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function ModulesPage() {
  const t = useTranslations('modules');
  const locale = useLocale();
  const isSpanish = locale === 'es';

  return (
    <>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>

      <Callout type="tip">
        {isSpanish 
          ? 'Crea un módulo rápidamente: '
          : 'Quickly create a module: '}
        <code>structa-cli add module NombreModule</code>
      </Callout>

      <h2>{t('basicModule')}</h2>

      <CodeBlock
        title="users.module.ts"
        language="typescript"
        code={`import { Module } from '@structa/runtime';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}`}
      />

      <h2>{t('rootModule')}</h2>

      <CodeBlock
        title="app.module.ts"
        language="typescript"
        code={`import { Module } from '@structa/runtime';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [UsersModule, AuthModule],
})
export class AppModule {}`}
      />

      <h2>{t('featureModules')}</h2>

      <CodeBlock
        title="posts/posts.module.ts"
        language="typescript"
        code={`import { Module } from '@structa/runtime';
import { PostsController } from './posts.controller';
import { PostsService } from './posts.service';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [UsersModule],
  controllers: [PostsController],
  providers: [PostsService],
})
export class PostsModule {}`}
      />

      <Callout type="info">
        {isSpanish 
          ? 'Importa otros módulos para usar sus proveedores exportados en tus controladores y servicios.'
          : 'Import other modules to use their exported providers in your controllers and services.'}
      </Callout>

      <h2>{t('globalModules')}</h2>

      <CodeBlock
        title="config/config.module.ts"
        language="typescript"
        code={`import { Module, Global } from '@structa/runtime';

@Global()
@Module({
  providers: [ConfigService],
  exports: [ConfigService],
})
export class ConfigModule {}`}
      />

      <h2>{t('dynamicModules')}</h2>

      <CodeBlock
        title="database.module.ts"
        language="typescript"
        code={`import { Module, DynamicModule } from '@structa/runtime';

@Module({})
export class DatabaseModule {
  static forRoot(config: { host: string; port: number }): DynamicModule {
    return {
      module: DatabaseModule,
      providers: [{ provide: 'DB_CONFIG', useValue: config }, DatabaseService],
      exports: [DatabaseService],
    };
  }
}`}
      />

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><Link href={`/${locale}/docs/guards`}>{isSpanish ? 'Guards' : 'Guards'}</Link> - {isSpanish ? 'Protege rutas' : 'Protect routes'}</li>
        <li><Link href={`/${locale}/docs/middleware`}>{isSpanish ? 'Middleware' : 'Middleware'}</Link> - {isSpanish ? 'Interceptores de solicitud/respuesta' : 'Request/response interceptors'}</li>
      </ul>
    </>
  );
}
