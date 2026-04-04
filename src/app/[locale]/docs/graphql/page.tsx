"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function GraphQLPage() {
  const t = useTranslations('graphql');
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
        <code>npm install @structa/graphql</code>
        {' | '}
        {isSpanish 
          ? 'Crea un resolver: '
          : 'Create a resolver: '}
        <code>structa-cli add resolver NombreResolver</code>
      </Callout>

      <h2>{t('setup')}</h2>

      <CodeBlock
        title="app.module.ts"
        language="typescript"
        code={`import { Module } from '@structa/runtime';
import { GraphQLModule } from '@structa/graphql';

@Module({
  imports: [
    GraphQLModule.forRoot({
      autoSchema: true,
      path: '/graphql',
      playground: true,
    }),
  ],
})
export class AppModule {}`}
      />

      <h2>{t('resolvers')}</h2>

      <CodeBlock
        title="users.resolver.ts"
        language="typescript"
        code={`import { Resolver, Query, Mutation, Args } from '@structa/graphql';
import { UsersService } from './users.service';

@Resolver(() => User)
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Query(() => [User])
  users() {
    return this.usersService.findAll();
  }

  @Query(() => User, { nullable: true })
  user(@Args('id') id: number) {
    return this.usersService.findOne(id);
  }

  @Mutation(() => User)
  createUser(@Args('data') data: CreateUserInput) {
    return this.usersService.create(data);
  }
}`}
      />

      <h2>{t('codeFirst')}</h2>

      <CodeBlock
        title="user.object.ts"
        language="typescript"
        code={`import { ObjectType, Field, Int } from '@structa/graphql';

@ObjectType()
export class User {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field()
  email: string;
}`}
      />

      <Callout type="info">
        {isSpanish
          ? 'Structa soporta tanto schema-first como code-first GraphQL.'
          : 'Structa supports both schema-first and code-first GraphQL.'}
      </Callout>

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><Link href={`/${locale}/docs/websockets`}>{isSpanish ? 'WebSockets' : 'WebSockets'}</Link> - {isSpanish ? 'Comunicación en tiempo real' : 'Real-time communication'}</li>
        <li><Link href={`/${locale}/docs/controllers`}>{isSpanish ? 'Controladores' : 'Controllers'}</Link> - {isSpanish ? 'API REST tradicional' : 'Traditional REST API'}</li>
      </ul>
    </>
  );
}
