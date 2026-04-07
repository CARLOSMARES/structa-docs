"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function DSLPage() {
  const t = useTranslations('dsl');
  const locale = useLocale();
  const isSpanish = locale === 'es';

  return (
    <>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>

      <h2>{t('overview')}</h2>
      <p>
        {isSpanish 
          ? 'Structa utiliza archivos .structa que se compilan a JavaScript. Puedes definir Controllers, Services, Repositories y más usando la sintaxis DSL.'
          : 'Structa uses .structa files that compile to JavaScript. You can define Controllers, Services, Repositories and more using the DSL syntax.'}
      </p>

      <CodeBlock
        title="src/main.structa"
        language="structa"
        code={`controller UserController {
    path: "/users"
    
    @Inject("UserService")
    userService
    
    @Get("/")
    async getAll() {
        return await this.userService.findAll()
    }
    
    @Get("/:id")
    async getById(id) {
        return await this.userService.findById(id)
    }
    
    @Post("/")
    async create(data) {
        return await this.userService.create(data)
    }
}

service UserService {
    @Inject("UserRepository")
    userRepo
    
    async findAll() {
        return await this.userRepo.findAll()
    }
    
    async findById(id) {
        return await this.userRepo.findById(id)
    }
    
    async create(data) {
        return await this.userRepo.save(data)
    }
}

repository UserRepository {
    async findAll() {
        return [
            { id: 1, name: "John", email: "john@example.com" },
            { id: 2, name: "Jane", email: "jane@example.com" }
        ]
    }
    
    async findById(id) {
        return { id, name: "John", email: "john@example.com" }
    }
    
    async save(data) {
        return { id: Date.now(), ...data }
    }
}`}
      />

      <h2>{t('keywords')}</h2>

      <div className="grid gap-4 my-6">
        <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800">
          <code className="text-emerald-400 font-semibold">controller</code>
          <p className="text-zinc-400 mt-2">
            {isSpanish ? 'Manejador de solicitudes HTTP con rutas' : 'HTTP request handler with routes'}
          </p>
        </div>
        <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800">
          <code className="text-emerald-400 font-semibold">service</code>
          <p className="text-zinc-400 mt-2">
            {isSpanish ? 'Capa de lógica de negocio' : 'Business logic layer'}
          </p>
        </div>
        <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800">
          <code className="text-emerald-400 font-semibold">repository</code>
          <p className="text-zinc-400 mt-2">
            {isSpanish ? 'Capa de acceso a datos' : 'Data access layer'}
          </p>
        </div>
        <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800">
          <code className="text-emerald-400 font-semibold">dto</code>
          <p className="text-zinc-400 mt-2">
            {isSpanish ? 'Objeto de transferencia de datos' : 'Data transfer object'}
          </p>
        </div>
        <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800">
          <code className="text-emerald-400 font-semibold">middleware</code>
          <p className="text-zinc-400 mt-2">
            {isSpanish ? 'Middleware de solicitud/respuesta' : 'Request/response middleware'}
          </p>
        </div>
        <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800">
          <code className="text-emerald-400 font-semibold">module</code>
          <p className="text-zinc-400 mt-2">
            {isSpanish ? 'Definición de módulo de aplicación' : 'Application module definition'}
          </p>
        </div>
        <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800">
          <code className="text-emerald-400 font-semibold">entity</code>
          <p className="text-zinc-400 mt-2">
            {isSpanish ? 'Entidad de base de datos' : 'Database entity'}
          </p>
        </div>
      </div>

      <h2>{t('decorators')}</h2>

      <h3>{t('httpDecorators')}</h3>

      <div className="grid gap-3 my-4">
        <div className="flex items-center gap-4 p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">@Get(path)</code>
          <span className="text-zinc-400">GET {isSpanish ? 'solicitud' : 'request'}</span>
        </div>
        <div className="flex items-center gap-4 p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">@Post(path)</code>
          <span className="text-zinc-400">POST {isSpanish ? 'solicitud' : 'request'}</span>
        </div>
        <div className="flex items-center gap-4 p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">@Put(path)</code>
          <span className="text-zinc-400">PUT {isSpanish ? 'solicitud' : 'request'}</span>
        </div>
        <div className="flex items-center gap-4 p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">@Patch(path)</code>
          <span className="text-zinc-400">PATCH {isSpanish ? 'solicitud' : 'request'}</span>
        </div>
        <div className="flex items-center gap-4 p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">@Delete(path)</code>
          <span className="text-zinc-400">DELETE {isSpanish ? 'solicitud' : 'request'}</span>
        </div>
      </div>

      <h3>{t('diDecorators')}</h3>

      <CodeBlock
        language="structa"
        code={`service UserService {
    @Inject("UserRepository")
    userRepo
    
    @Inject("CacheService")
    cache
}`}
      />

      <h2>{t('dataTypes')}</h2>

      <CodeBlock
        language="structa"
        code={`dto CreateUserDto {
    name: string
    email: string
    age: int
    active: boolean
    createdAt: datetime
    metadata: json
}`}
      />

      <h2>{t('modules')}</h2>

      <CodeBlock
        language="structa"
        code={`module UserModule {
    controllers: [UserController]
    services: [UserService]
    repositories: [UserRepository]
}

module AppModule {
    controllers: [UserController, ProductController]
    services: [UserService, ProductService]
    repositories: [UserRepository, ProductRepository]
}`}
      />

      <Callout type="info">
        {isSpanish
          ? 'Los archivos .structa se compilan automáticamente a JavaScript cuando usas structa dev o structa build.'
          : '.structa files are automatically compiled to JavaScript when you use structa dev or structa build.'}
      </Callout>

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><Link href={`/${locale}/docs/controllers`}>{isSpanish ? 'Controladores' : 'Controllers'}</Link> - {isSpanish ? 'Maneja solicitudes HTTP' : 'Handle HTTP requests'}</li>
        <li><Link href={`/${locale}/docs/services`}>{isSpanish ? 'Servicios' : 'Services'}</Link> - {isSpanish ? 'Lógica de negocio' : 'Business logic'}</li>
        <li><Link href={`/${locale}/docs/cli`}>{isSpanish ? 'CLI' : 'CLI'}</Link> - {isSpanish ? 'Referencia de comandos' : 'Commands reference'}</li>
      </ul>
    </>
  );
}
