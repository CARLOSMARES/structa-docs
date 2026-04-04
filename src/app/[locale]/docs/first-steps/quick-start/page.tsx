"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function QuickStartPage() {
  const t = useTranslations('quickStart');
  const locale = useLocale();
  const isSpanish = locale === 'es';

  return (
    <>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>

      <h2>{t('createProject')}</h2>

      <CodeBlock
        language="bash"
        code={`structa new my-api
cd my-api
npm run dev`}
      />

      <h2>{t('createController')}</h2>

      <CodeBlock
        title="src/users.controller.ts"
        language="typescript"
        code={`import { Controller, Get, Post, Body } from '@structa/runtime';

@Controller('users')
export class UsersController {
  private users = [
    { id: 1, name: 'John' },
    { id: 2, name: 'Jane' }
  ];

  @Get()
  findAll() {
    return this.users;
  }

  @Get(':id')
  findOne(id: string) {
    return this.users.find(u => u.id === parseInt(id));
  }

  @Post()
  create(@Body() user: { name: string }) {
    const newUser = { id: this.users.length + 1, ...user };
    this.users.push(newUser);
    return newUser;
  }
}`}
      />

      <h2>{t('defineService')}</h2>

      <CodeBlock
        title="src/users.service.ts"
        language="typescript"
        code={`import { Injectable } from '@structa/runtime';

@Injectable()
export class UsersService {
  private users = [{ id: 1, name: 'John' }];

  findAll() {
    return this.users;
  }

  create(data: { name: string }) {
    const user = { id: this.users.length + 1, ...data };
    this.users.push(user);
    return user;
  }
}`}
      />

      <h2>{t('createModule')}</h2>

      <CodeBlock
        title="src/app.module.ts"
        language="typescript"
        code={`import { Module } from '@structa/runtime';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
})
export class AppModule {}`}
      />

      <h2>{t('startApplication')}</h2>

      <CodeBlock
        title="src/main.ts"
        language="typescript"
        code={`import { StructaFactory } from '@structa/runtime';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await StructaFactory.create(AppModule);
  await app.listen(3000);
  console.log('Server running on http://localhost:3000');
}

bootstrap();`}
      />

      <Callout type="success">
        {isSpanish
          ? '¡Ejecuta npm run dev y visita http://localhost:3000/users!'
          : 'Run npm run dev and visit http://localhost:3000/users!'}
      </Callout>

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><Link href={`/${locale}/docs/controllers`}>{isSpanish ? 'Controladores' : 'Controllers'}</Link> - {isSpanish ? 'Más sobre rutas' : 'More about routing'}</li>
        <li><Link href={`/${locale}/docs/services`}>{isSpanish ? 'Servicios' : 'Services'}</Link> - {isSpanish ? 'Lógica de negocio' : 'Business logic'}</li>
      </ul>
    </>
  );
}
