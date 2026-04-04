"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function WebSocketsPage() {
  const t = useTranslations('websockets');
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
        <code>npm install @structa/websockets</code>
        {' | '}
        {isSpanish 
          ? 'Crea un gateway: '
          : 'Create a gateway: '}
        <code>structa-cli add gateway NombreGateway</code>
      </Callout>

      <h2>{t('gateway')}</h2>

      <CodeBlock
        title="events.gateway.ts"
        language="typescript"
        code={`import { Gateway, SubscribeMessage, WebSocketServer } from '@structa/runtime';
import { Server } from 'socket.io';

@Gateway()
export class EventsGateway {
  @WebSocketServer()
  server: Server;

  @SubscribeMessage('message')
  handleMessage(client: any, payload: any): string {
    return 'Hello from Structa!';
  }
}`}
      />

      <h2>{t('broadcasting')}</h2>

      <CodeBlock
        title="events.gateway.ts"
        language="typescript"
        code={`import { Gateway, SubscribeMessage, WebSocketServer } from '@structa/runtime';

@Gateway()
export class EventsGateway {
  @WebSocketServer()
  server: any;

  @SubscribeMessage('chat')
  handleChat(client: any, payload: { message: string }) {
    this.server.emit('chat-message', {
      clientId: client.id,
      message: payload.message
    });
  }
}`}
      />

      <h2>{t('guards')}</h2>

      <CodeBlock
        title="events.gateway.ts"
        language="typescript"
        code={`import { Gateway, UseGuards } from '@structa/runtime';
import { WsAuthGuard } from './ws-auth.guard';

@Gateway()
@UseGuards(WsAuthGuard)
export class EventsGateway {}`}
      />

      <Callout type="info">
        {isSpanish
          ? 'Los Gateways de WebSocket pueden inyectar servicios como los controllers.'
          : 'WebSocket Gateways can inject services like controllers.'}
      </Callout>

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><Link href={`/${locale}/docs/graphql`}>{isSpanish ? 'GraphQL' : 'GraphQL'}</Link> - {isSpanish ? '另一个API方案' : 'Another API solution'}</li>
        <li><Link href={`/${locale}/docs/controllers`}>{isSpanish ? 'Controladores' : 'Controllers'}</Link> - {isSpanish ? 'Aprende sobre HTTP' : 'Learn about HTTP'}</li>
      </ul>
    </>
  );
}
