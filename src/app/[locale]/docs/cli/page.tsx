"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function CLIPage() {
  const t = useTranslations('cli');
  const locale = useLocale();
  const isSpanish = locale === 'es';

  return (
    <>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>

      <h2>{t('installation')}</h2>

      <CodeBlock
        language="bash"
        code={`npm install -g @structa-cli/cli

# or using npx
npx @structa-cli/cli init my-project`}
      />

      <h2>{isSpanish ? 'Comandos Principales' : 'Main Commands'}</h2>

      <CodeBlock
        language="bash"
        code={`# Initialize a new project
structa-cli init my-api

# Start development server
structa-cli dev

# Build for production
structa-cli build

# Generate OpenAPI documentation
structa-cli docs`}
      />

      <h2>{isSpanish ? 'Agregar Componentes' : 'Add Components'}</h2>
      <p>
        {isSpanish 
          ? 'Usa el comando add para crear componentes rápidamente:'
          : 'Use the add command to quickly create components:'}
      </p>

      <CodeBlock
        language="bash"
        code={`# Add a controller
structa-cli add controller UserController

# Add a service
structa-cli add service UserService

# Add a module
structa-cli add module UserModule

# Add middleware
structa-cli add middleware AuthMiddleware

# Add a guard
structa-cli add guard AuthGuard

# Add a GraphQL resolver
structa-cli add resolver UserResolver

# Add a WebSocket gateway
structa-cli add gateway ChatGateway

# Specify custom path
structa-cli add controller UserController --path src/users`}
      />

      <h2>{isSpanish ? 'Opciones de Desarrollo' : 'Development Options'}</h2>

      <CodeBlock
        language="bash"
        code={`# Development with custom port
structa-cli dev --port 3001

# Enable hot reload
structa-cli dev --hot-reload

# Watch mode for building
structa-cli build --watch

# Specify source and output directories
structa-cli build --source src --output dist`}
      />

      <h2>{isSpanish ? 'Generar desde Schema' : 'Generate from Schema'}</h2>
      <p>
        {isSpanish
          ? 'Genera código TypeScript desde archivos de schema YAML/JSON:'
          : 'Generate TypeScript code from YAML/JSON schema files:'}
      </p>

      <CodeBlock
        language="bash"
        code={`# Generate from schema.yaml
structa-cli generate --schema schema.yaml

# Specify output directory
structa-cli generate --output src/generated

# Watch for changes
structa-cli generate --watch`}
      />

      <h2>{isSpanish ? 'Generar Documentación' : 'Generate Documentation'}</h2>

      <CodeBlock
        language="bash"
        code={`# Generate OpenAPI JSON spec
structa-cli docs

# Generate in specific format
structa-cli docs --format openapi
structa-cli docs --format html

# Specify output directory
structa-cli docs --output ./docs`}
      />

      <h2>{isSpanish ? 'Paquetes Adicionales' : 'Additional Packages'}</h2>
      <p>
        {isSpanish
          ? 'Instala paquetes adicionales según tus necesidades:'
          : 'Install additional packages as needed:'}
      </p>

      <CodeBlock
        language="bash"
        code={`# GraphQL support
npm install @structa/graphql

# WebSockets support
npm install @structa/websockets

# Swagger/OpenAPI documentation
npm install @structa/swagger

# Testing utilities
npm install @structa/testing

# Validation
npm install @structa/validator

# Database ORM integration
npm install @structa/typeorm
npm install @structa/prisma`}
      />

      <Callout type="info">
        {isSpanish
          ? 'Usa structa-cli --help para ver todos los comandos disponibles.'
          : 'Use structa-cli --help to see all available commands.'}
      </Callout>

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><Link href={`/${locale}/docs/deployment`}>{isSpanish ? 'Despliegue' : 'Deployment'}</Link> - {isSpanish ? 'Despliega tu aplicación' : 'Deploy your application'}</li>
        <li><Link href={`/${locale}/docs/swagger`}>Swagger</Link> - {isSpanish ? 'Documenta tu API' : 'Document your API'}</li>
        <li><Link href={`/${locale}/docs/graphql`}>GraphQL</Link> - {isSpanish ? 'Añade soporte GraphQL' : 'Add GraphQL support'}</li>
        <li><Link href={`/${locale}/docs/testing`}>Testing</Link> - {isSpanish ? 'Prueba tu código' : 'Test your code'}</li>
      </ul>
    </>
  );
}
