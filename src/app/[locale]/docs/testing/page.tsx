"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function TestingPage() {
  const t = useTranslations('testing');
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
        <code>npm install @structa/testing</code>
      </Callout>

      <h2>{t('testingModule')}</h2>
      <p>
        {isSpanish
          ? 'Crea un módulo de testing con los providers y controllers que necesitas probar:'
          : 'Create a testing module with the providers and controllers you need to test:'}
      </p>

      <CodeBlock
        title="users.service.spec.ts"
        language="typescript"
        code={`import { describe, it, expect, beforeEach } from '@structa/testing';
import { createTestingModule, TestingModule } from '@structa/testing';
import { UsersService } from './users.service';
import { DatabaseService } from './database.service';

describe('UsersService', () => {
  let module: TestingModule;
  let usersService: UsersService;
  let dbService: DatabaseService;

  beforeEach(async () => {
    module = await createTestingModule({
      providers: [UsersService, DatabaseService],
    });
    
    usersService = module.get(UsersService);
    dbService = module.get(DatabaseService);
  });

  it('should be defined', () => {
    expect(usersService).toBeDefined();
  });

  it('should return all users', async () => {
    const users = await usersService.findAll();
    expect(users).toHaveLength(2);
  });
});`}
      />

      <h2>{t('mocking')}</h2>
      <p>
        {isSpanish
          ? 'Usa createMock para crear mocks de tus servicios:'
          : 'Use createMock to create mocks of your services:'}
      </p>

      <CodeBlock
        title="users.service.spec.ts"
        language="typescript"
        code={`import { createMock, mockProvider } from '@structa/testing';

describe('UsersService', () => {
  let module: TestingModule;
  let usersService: UsersService;

  const mockDbService = createMock<DatabaseService>({
    findAll: () => Promise.resolve([
      { id: 1, name: 'John', email: 'john@example.com' },
      { id: 2, name: 'Jane', email: 'jane@example.com' },
    ]),
  });

  beforeEach(async () => {
    module = await createTestingModule({
      providers: [
        UsersService,
        mockProvider(DatabaseService, mockDbService),
      ],
    });
    
    usersService = module.get(UsersService);
  });

  it('should return mocked users', async () => {
    const users = await usersService.findAll();
    expect(users).toHaveLength(2);
    expect(users[0].name).toBe('John');
  });
});`}
      />

      <h2>{t('expect')}</h2>
      <p>
        {isSpanish
          ? 'Usa Expect para assertions similares a Jest:'
          : 'Use Expect for Jest-like assertions:'}
      </p>

      <CodeBlock
        language="typescript"
        code={`import { expect } from '@structa/testing';

it('should pass assertions', () => {
  expect(1 + 1).toBe(2);
  expect([1, 2, 3]).toContain(2);
  expect('hello world').toContain('world');
  expect(null).toBeNull();
  expect(undefined).toBeUndefined();
  expect(5).toBeGreaterThan(3);
  expect(3).toBeLessThan(5);
  expect({ name: 'John' }).toMatchObject({ name: 'John' });
});

it('should test throws', () => {
  const throwError = () => { throw new Error('Test error'); };
  expect(throwError).toThrow('Test error');
});`}
      />

      <h2>{t('spies')}</h2>
      <p>
        {isSpanish
          ? 'Usa Spy para espiar funciones existentes:'
          : 'Use Spy to spy on existing functions:'}
      </p>

      <CodeBlock
        language="typescript"
        code={`import { Spy, when } from '@structa/testing';

it('should spy on methods', () => {
  const user = { 
    name: 'John', 
    getName: () => 'John' 
  };
  
  const spy = Spy(user, 'getName');
  spy.thenReturn('Spy');
  
  expect(user.getName()).toBe('Spy');
  expect(spy.getNumberOfCalls()).toBe(1);
  
  spy.restore();
});`}
      />

      <h2>{t('async')}</h2>
      <CodeBlock
        language="typescript"
        code={`import { describe, it, expect } from '@structa/testing';

describe('Async tests', () => {
  it('should handle async/await', async () => {
    const result = await Promise.resolve(42);
    expect(result).toBe(42);
  });

  it('should handle promises', () => {
    return expect(Promise.resolve('hello')).resolves.toBe('hello');
  });

  it('should handle rejected promises', () => {
    return expect(Promise.reject(new Error('fail'))).rejects.toThrow('fail');
  });
});`}
      />

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><Link href={`/${locale}/docs/guards`}>{isSpanish ? 'Guards' : 'Guards'}</Link> - {isSpanish ? 'Proteger tus endpoints' : 'Protect your endpoints'}</li>
        <li><Link href={`/${locale}/docs/deployment`}>{isSpanish ? 'Despliegue' : 'Deployment'}</Link> - {isSpanish ? 'Publicar tu API' : 'Deploy your API'}</li>
      </ul>
    </>
  );
}
