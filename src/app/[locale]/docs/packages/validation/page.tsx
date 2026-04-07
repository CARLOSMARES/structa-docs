"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function ValidationPage() {
  const t = useTranslations('validation');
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
        <code>structa add @structa/validation</code>
      </Callout>

      <h2>{t('decorators')}</h2>

      <CodeBlock
        title="dto/UserDto.structa"
        language="structa"
        code={`dto CreateUserDto {
    @IsString()
    @MinLength(3)
    name

    @IsEmail()
    email

    @IsInt()
    @Min(18)
    @Max(100)
    age

    @IsString()
    @IsOptional()
    phone

    @IsBoolean()
    acceptTerms
}`}
      />

      <h2>Available Validators</h2>

      <div className="grid gap-3 my-4">
        <div className="p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">@IsString()</code>
          <span className="text-zinc-400 ml-2">{isSpanish ? 'Debe ser string' : 'Value must be a string'}</span>
        </div>
        <div className="p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">@IsEmail()</code>
          <span className="text-zinc-400 ml-2">{isSpanish ? 'Debe ser email válido' : 'Value must be a valid email'}</span>
        </div>
        <div className="p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">@IsInt()</code>
          <span className="text-zinc-400 ml-2">{isSpanish ? 'Debe ser entero' : 'Value must be an integer'}</span>
        </div>
        <div className="p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">@Min(n)</code>
          <span className="text-zinc-400 ml-2">{isSpanish ? 'Valor mínimo' : 'Minimum value'}</span>
        </div>
        <div className="p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">@Max(n)</code>
          <span className="text-zinc-400 ml-2">{isSpanish ? 'Valor máximo' : 'Maximum value'}</span>
        </div>
        <div className="p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">@IsOptional()</code>
          <span className="text-zinc-400 ml-2">{isSpanish ? 'Puede ser undefined' : 'Value can be undefined'}</span>
        </div>
      </div>

      <h2>{t('customValidation')}</h2>

      <CodeBlock
        language="structa"
        code={`dto RegisterDto {
    @IsString()
    @MinLength(8)
    @Matches(/^[A-Z].*/, 'Must start with uppercase')
    username

    @IsEnum(UserRole)
    role
}`}
      />

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><Link href={`/${locale}/docs/packages/cache`}>{isSpanish ? 'Caché' : 'Cache'}</Link> - {isSpanish ? 'Mejora el rendimiento' : 'Improve performance'}</li>
        <li><Link href={`/${locale}/docs/packages/queue`}>{isSpanish ? 'Cola' : 'Queue'}</Link> - {isSpanish ? 'Procesa trabajos en segundo plano' : 'Process background jobs'}</li>
      </ul>
    </>
  );
}
