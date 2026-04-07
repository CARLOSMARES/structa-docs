"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function QueuePage() {
  const t = useTranslations('queue');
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
        <code>structa add @structa/queue</code>
      </Callout>

      <h2>{t('jobs')}</h2>

      <CodeBlock
        title="Basic Usage"
        language="javascript"
        code={`import { createQueueService } from '@structa/queue';

const queue = createQueueService({ driver: 'memory' });

// Define job handler
await queue.process('send-email', async (job) => {
  console.log('Sending email to', job.data.to);
  return { sent: true };
});

// Add job to queue
await queue.add('send-email', {
  to: 'user@example.com',
  subject: 'Hello',
  body: 'World'
});`}
      />

      <h2>Job Options</h2>

      <CodeBlock
        language="javascript"
        code={`const job = await queue.add('process-image', data, {
  attempts: 3,           // Max retry attempts
  backoff: {
    type: 'exponential',  // 'fixed' | 'exponential'
    delay: 1000           // Initial delay in ms
  },
  delay: 5000,            // Delay before processing
  removeOnComplete: true,
  removeOnFail: false
});`}
      />

      <h2>{t('retry')}</h2>

      <CodeBlock
        title="Exponential Backoff"
        language="javascript"
        code={`await queue.add('api-call', data, {
  attempts: 5,
  backoff: {
    type: 'exponential',
    delay: 1000  // Retries at 1s, 2s, 4s, 8s...
  }
});`}
      />

      <h2>Queue API</h2>

      <div className="grid gap-3 my-4">
        <div className="p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">queue.add(name, data, options)</code>
          <span className="text-zinc-400 ml-2">{isSpanish ? 'Agregar trabajo' : 'Add job'}</span>
        </div>
        <div className="p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">queue.process(name, handler)</code>
          <span className="text-zinc-400 ml-2">{isSpanish ? 'Procesar trabajos' : 'Process jobs'}</span>
        </div>
        <div className="p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">queue.pause()</code>
          <span className="text-zinc-400 ml-2">{isSpanish ? 'Pausar cola' : 'Pause queue'}</span>
        </div>
        <div className="p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">queue.resume()</code>
          <span className="text-zinc-400 ml-2">{isSpanish ? 'Reanudar cola' : 'Resume queue'}</span>
        </div>
      </div>

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><Link href={`/${locale}/docs/packages/mail`}>{isSpanish ? 'Correo' : 'Mail'}</Link> - {isSpanish ? 'Envía correos electrónicos' : 'Send emails'}</li>
        <li><Link href={`/${locale}/docs/services`}>{isSpanish ? 'Servicios' : 'Services'}</Link> - {isSpanish ? 'Lógica de negocio' : 'Business logic'}</li>
      </ul>
    </>
  );
}
