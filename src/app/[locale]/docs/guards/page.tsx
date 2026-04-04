"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function GuardsPage() {
  const t = useTranslations('guards');
  const locale = useLocale();
  const isSpanish = locale === 'es';

  return (
    <>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>

      <Callout type="tip">
        {isSpanish 
          ? 'Crea un guard rápidamente: '
          : 'Quickly create a guard: '}
        <code>structa-cli add guard NombreGuard</code>
      </Callout>

      <h2>{t('basicGuard')}</h2>

      <CodeBlock
        title="auth.guard.ts"
        language="typescript"
        code={`import { Injectable, CanActivate, ExecutionContext } from '@structa/runtime';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization;
    
    if (!token) {
      return false;
    }
    
    return this.validateToken(token);
  }

  private validateToken(token: string): boolean {
    return token.startsWith('Bearer ');
  }
}`}
      />

      <h2>{t('usingGuards')}</h2>

      <CodeBlock
        title="users.controller.ts"
        language="typescript"
        code={`import { Controller, Get, Post, UseGuards } from '@structa/runtime';
import { AuthGuard } from '../guards/auth.guard';

@Controller('users')
@UseGuards(AuthGuard)
export class UsersController {
  @Get()
  findAll() {
    return [];
  }

  @Post()
  create() {
    return { id: 1 };
  }
}`}
      />

      <h2>{t('roleBasedGuards')}</h2>

      <CodeBlock
        title="roles.guard.ts"
        language="typescript"
        code={`import { Injectable, CanActivate, ExecutionContext, SetMetadata } from '@structa/runtime';

export const Roles = (...roles: string[]) => SetMetadata('roles', roles);

@Injectable()
export class RolesGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = context.getHandler().getMetadata<string[]>('roles') || [];
    
    if (requiredRoles.length === 0) {
      return true;
    }
    
    const { user } = context.switchToHttp().getRequest();
    return requiredRoles.some((role) => user.roles?.includes(role));
  }
}`}
      />

      <CodeBlock
        title="users.controller.ts"
        language="typescript"
        code={`import { Controller, Get, UseGuards } from '@structa/runtime';
import { RolesGuard, Roles } from '../guards/roles.guard';

@Controller('users')
export class UsersController {
  @Get('admins')
  @UseGuards(RolesGuard)
  @Roles('admin')
  findAdmins() {
    return [];
  }
}`}
      />

      <Callout type="info">
        {isSpanish 
          ? 'Los guards se ejecutan después de todo el middleware pero antes de los interceptores.'
          : 'Guards are executed after all middleware but before interceptors. Use them for authentication and authorization.'}
      </Callout>

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><Link href={`/${locale}/docs/middleware`}>{isSpanish ? 'Middleware' : 'Middleware'}</Link> - {isSpanish ? 'Transformación de solicitud/respuesta' : 'Request/response transformation'}</li>
        <li><Link href={`/${locale}/docs/di-container`}>{isSpanish ? 'Contenedor DI' : 'DI Container'}</Link> - {isSpanish ? 'Profundiza en inyección de dependencias' : 'Deep dive into DI'}</li>
      </ul>
    </>
  );
}
