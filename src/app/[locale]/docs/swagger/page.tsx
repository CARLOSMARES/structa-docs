"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function SwaggerPage() {
  const t = useTranslations('swagger');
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
        <code>npm install @structa/swagger</code>
      </Callout>

      <h2>{t('setup')}</h2>

      <CodeBlock
        title="app.module.ts"
        language="typescript"
        code={`import { Module } from '@structa/runtime';
import { SwaggerModule } from '@structa/swagger';

@Module({
  imports: [
    SwaggerModule.forRoot({
      title: 'My API',
      description: 'API documentation',
      version: '1.0',
      path: '/api-docs',
    }),
  ],
})
export class AppModule {}`}
      />

      <Callout type="info">
        {isSpanish
          ? 'Visita http://localhost:3000/api-docs para ver la documentación interactiva.'
          : 'Visit http://localhost:3000/api-docs to see the interactive documentation.'}
      </Callout>

      <h2>{t('decorators')}</h2>

      <CodeBlock
        title="users.controller.ts"
        language="typescript"
        code={`import { Controller, Get, Post, Body, Param } from '@structa/runtime';
import { ApiTags, ApiOperation, ApiResponse } from '@structa/swagger';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  
  @ApiOperation({ summary: 'Get all users' })
  @ApiResponse({ status: 200, description: 'List of users' })
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @ApiOperation({ summary: 'Get user by ID' })
  @ApiResponse({ status: 200, description: 'User found' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({ status: 201, description: 'User created' })
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }
}`}
      />

      <h2>{t('schemas')}</h2>

      <CodeBlock
        title="users.dto.ts"
        language="typescript"
        code={`import { ApiProperty } from '@structa/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'John Doe', description: 'User name' })
  name: string;

  @ApiProperty({ example: 'john@example.com', description: 'User email' })
  email: string;

  @ApiProperty({ example: 25, description: 'User age', required: false })
  age?: number;
}

export class UserResponse {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'John Doe' })
  name: string;

  @ApiProperty({ example: 'john@example.com' })
  email: string;
}`}
      />

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><Link href={`/${locale}/docs/guards`}>{isSpanish ? 'Guards' : 'Guards'}</Link> - {isSpanish ? 'Proteger tu API' : 'Protect your API'}</li>
        <li><Link href={`/${locale}/docs/deployment`}>{isSpanish ? 'Despliegue' : 'Deployment'}</Link> - {isSpanish ? 'Publicar tu API' : 'Deploy your API'}</li>
      </ul>
    </>
  );
}
