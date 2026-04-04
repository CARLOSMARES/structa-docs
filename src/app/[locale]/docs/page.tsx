"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";

export default function DocsPage() {
  const t = useTranslations();
  const locale = useLocale();

  const isSpanish = locale === 'es';

  return (
    <>
      <h1>{isSpanish ? 'Introducción' : 'Introduction'}</h1>

      <p>
        <strong>Structa</strong> {isSpanish 
          ? 'es un framework de TypeScript para construir APIs, inspirado en NestJS. Proporciona una arquitectura robusta con un compilador basado en Rust que genera código TypeScript optimizado.'
          : 'is a TypeScript framework for building APIs, inspired by NestJS. It provides a robust architecture with a Rust-based compiler that generates optimized TypeScript code.'}
      </p>

      <Callout type="info">
        {isSpanish 
          ? 'Structa usa Rust para la compilación, proporcionando excelente rendimiento y seguridad de tipos para tu desarrollo de APIs.'
          : 'Structa uses Rust for compilation, providing excellent performance and type safety for your API development.'}
      </Callout>

      <h2>{t('features.title')}</h2>

      <ul>
        <li><strong>{t('features.rustPowered.title')}:</strong> {isSpanish ? 'Tiempos de compilación rápidos con verificación de tipos' : 'Fast build times with type checking'}</li>
        <li><strong>{isSpanish ? 'Arquitectura Basada en Decoradores' : 'Decorator-Based Architecture'}:</strong> {isSpanish ? 'Patrones familiares inspirados en NestJS' : 'Familiar patterns inspired by NestJS'}</li>
        <li><strong>{t('features.di.title')}:</strong> {isSpanish ? 'Contenedor integrado para gestionar dependencias' : 'Built-in container for managing dependencies'}</li>
        <li><strong>{isSpanish ? 'Diseño Modular' : 'Modular Design'}:</strong> {isSpanish ? 'Organiza tu aplicación en módulos' : 'Organize your application into modules'}</li>
        <li><strong>{t('features.protocols.title')}:</strong> {isSpanish ? 'Soporte para HTTP, WebSockets, GraphQL y Microservicios' : 'Support for HTTP, WebSockets, GraphQL, and Microservices'}</li>
      </ul>

      <h2>{isSpanish ? 'Características' : 'Features'}</h2>

      <h3>{isSpanish ? 'Características Principales' : 'Core Features'}</h3>
      <ul>
        <li><strong>{isSpanish ? 'Controladores' : 'Controllers'}:</strong> {isSpanish ? 'Manejar solicitudes HTTP con decoradores' : 'Handle HTTP requests with decorators'}</li>
        <li><strong>{isSpanish ? 'Servicios' : 'Services'}:</strong> {isSpanish ? 'Capa de lógica de negocio con inyección de dependencias' : 'Business logic layer with dependency injection'}</li>
        <li><strong>{isSpanish ? 'Módulos' : 'Modules'}:</strong> {isSpanish ? 'Organiza tu aplicación en módulos de características' : 'Organize your application into feature modules'}</li>
        <li><strong>{isSpanish ? 'Guards' : 'Guards'}:</strong> {isSpanish ? 'Proteger rutas con autenticación/autorización' : 'Protect routes with authentication/authorization'}</li>
        <li><strong>{isSpanish ? 'Middleware' : 'Middleware'}:</strong> {isSpanish ? 'Interceptar y transformar solicitudes/respuestas' : 'Intercept and transform requests/responses'}</li>
        <li><strong>{isSpanish ? 'Interceptores' : 'Interceptors'}:</strong> {isSpanish ? 'Agregar logging, caché y más' : 'Add logging, caching, and more'}</li>
      </ul>

      <h3>{isSpanish ? 'Formatos de Entrada' : 'Input Formats'}</h3>

      <CodeBlock
        title="Decorator-based TypeScript"
        language="typescript"
        code={`// Decorator-based TypeScript
@Controller('users')
class UsersController {
  @Get()
  findAll() { }
}

// DSL (Domain Specific Language)
controller('users') {
  get('/') { }
}

// Schema-first (YAML/JSON)`}
      />

      <h2>{isSpanish ? 'Ejemplo Rápido' : 'Quick Example'}</h2>

      <CodeBlock
        title="user.controller.ts"
        language="typescript"
        code={`import { Controller, Get, Post } from '@structa/runtime';

@Controller('users')
export class UsersController {
  @Get()
  findAll(): User[] {
    return this.usersService.findAll();
  }

  @Post()
  create(@Body() createUserDto: CreateUserDto): User {
    return this.usersService.create(createUserDto);
  }
}`}
      />

      <h2>{t('installation.title')}</h2>

      <CodeBlock
        language="bash"
        code={`npm install -g @structa/cli
# or
npx @structa/cli init my-project`}
      />

      <h2>{t('installation.nextSteps')}</h2>
      <ul>
        <li><a href={`/${locale}/docs/first-steps/installation`}>{t('sidebar.installation')}</a> - {isSpanish ? 'Configura Structa en tu proyecto' : 'Set up Structa in your project'}</li>
        <li><a href={`/${locale}/docs/first-steps/quick-start`}>{t('sidebar.quickStart')}</a> - {isSpanish ? 'Construye tu primera API' : 'Build your first API'}</li>
        <li><a href={`/${locale}/docs/controllers`}>{t('sidebar.controllers')}</a> - {isSpanish ? 'Aprende sobre enrutamiento HTTP' : 'Learn about HTTP routing'}</li>
      </ul>
    </>
  );
}
