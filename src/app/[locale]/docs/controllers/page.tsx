"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";

export default function ControllersPage() {
  const t = useTranslations('controllers');
  const locale = useLocale();
  const isSpanish = locale === 'es';

  return (
    <>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>

      <Callout type="tip">
        {isSpanish 
          ? 'Crea un controlador rápidamente: '
          : 'Quickly create a controller: '}
        <code>structa-cli add controller NombreController</code>
      </Callout>

      <h2>{t('basicController')}</h2>

      <CodeBlock
        title="users.controller.ts"
        language="typescript"
        code={`import { Controller, Get } from '@structa/runtime';

@Controller('users')
export class UsersController {
  @Get()
  findAll() {
    return 'Returns all users';
  }
}`}
      />

      <h2>{t('httpDecorators')}</h2>

      <table>
        <thead>
          <tr>
            <th>Decorator</th>
            <th>{isSpanish ? 'Método' : 'Method'}</th>
            <th>{isSpanish ? 'Descripción' : 'Description'}</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>@Get()</td><td>GET</td><td>{t('retrieve')}</td></tr>
          <tr><td>@Post()</td><td>POST</td><td>{t('create')}</td></tr>
          <tr><td>@Put()</td><td>PUT</td><td>{t('updateFull')}</td></tr>
          <tr><td>@Patch()</td><td>PATCH</td><td>{t('updatePartial')}</td></tr>
          <tr><td>@Delete()</td><td>DELETE</td><td>{t('remove')}</td></tr>
          <tr><td>@Options()</td><td>OPTIONS</td><td>{t('cors')}</td></tr>
          <tr><td>@Head()</td><td>HEAD</td><td>{t('headersOnly')}</td></tr>
        </tbody>
      </table>

      <h2>{t('routeParameters')}</h2>

      <CodeBlock
        title="users.controller.ts"
        language="typescript"
        code={`import { Controller, Get, Param, Query } from '@structa/runtime';

@Controller('users')
export class UsersController {
  @Get()
  findAll(@Query('page') page: string) {
    return \`Users page \${page || '1'}\`;
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return \`User \${id}\`;
  }

  @Get(':id/posts')
  getUserPosts(@Param('id') userId: string, @Query('limit') limit: string) {
    return \`Posts for user \${userId}, limit: \${limit || '10'}\`;
  }
}`}
      />

      <h2>{t('requestBody')}</h2>

      <CodeBlock
        title="users.controller.ts"
        language="typescript"
        code={`import { Controller, Post, Body } from '@structa/runtime';

@Controller('users')
export class UsersController {
  @Post()
  create(@Body() createUserDto: any) {
    return createUserDto;
  }

  @Post('bulk')
  createBulk(@Body('users') users: any[]) {
    return \`Creating \${users.length} users\`;
  }
}`}
      />

      <h2>{t('asyncControllers')}</h2>

      <CodeBlock
        title="users.controller.ts"
        language="typescript"
        code={`import { Controller, Get } from '@structa/runtime';

@Controller('users')
export class UsersController {
  @Get()
  async findAll() {
    const users = await this.usersService.findAll();
    return users;
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const user = await this.usersService.findOne(+id);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }
}`}
      />

      <Callout type="info">
        {isSpanish 
          ? 'Structa soporta tanto métodos de controlador síncronos como asíncronos. Usa async/await para operaciones de base de datos.'
          : 'Structa supports both synchronous and asynchronous controller methods. Use async/await for database operations.'}
      </Callout>

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><a href={`/${locale}/docs/services`}>{isSpanish ? 'Servicios' : 'Services'}</a> - {t('learnServices')}</li>
        <li><a href={`/${locale}/docs/guards`}>{isSpanish ? 'Guards' : 'Guards'}</a> - {t('learnGuards')}</li>
      </ul>
    </>
  );
}
