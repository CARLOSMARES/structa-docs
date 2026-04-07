"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function MailPage() {
  const t = useTranslations('mail');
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
        <code>structa add @structa/mail</code>
      </Callout>

      <h2>{t('drivers')}</h2>

      <CodeBlock
        title="SMTP Configuration"
        language="javascript"
        code={`import { createMailService } from '@structa/mail';

const mailer = createMailService({
  driver: 'smtp',
  host: 'smtp.example.com',
  port: 587,
  secure: false,
  auth: {
    user: 'your-email@example.com',
    pass: 'your-password'
  },
  from: 'Your App <noreply@example.com>'
});`}
      />

      <CodeBlock
        title="SendGrid Configuration"
        language="javascript"
        code={`const mailer = createMailService({
  driver: 'sendgrid',
  apiKey: process.env.SENDGRID_API_KEY,
  from: 'Your App <noreply@example.com>'
});`}
      />

      <CodeBlock
        title="Ethereal (Testing)"
        language="javascript"
        code={`const mailer = createMailService({
  driver: 'ethereal'  // No config needed for testing
});`}
      />

      <h2>Send Email</h2>

      <CodeBlock
        language="javascript"
        code={`// Simple email
await mailer.send({
  to: 'user@example.com',
  subject: 'Hello',
  text: 'Hello World!',
  html: '<h1>Hello World!</h1>'
});

// With template
await mailer.sendTemplate(
  { name: 'welcome', variables: { name: 'John' } },
  { to: 'user@example.com', subject: 'Welcome!' }
);`}
      />

      <h2>{t('templates')}</h2>

      <CodeBlock
        language="javascript"
        code={`import { registerTemplate } from '@structa/mail';

registerTemplate('order-confirmation', \`
<!DOCTYPE html>
<html>
<body>
  <h1>Thank you for your order!</h1>
  <p>Order ID: {{orderId}}</p>
</body>
</html>
\`);

// Use template
await mailer.sendTemplate(
  { 
    name: 'order-confirmation',
    variables: { orderId: 'ORD-12345' }
  },
  { to: 'user@example.com', subject: 'Order Confirmed' }
);`}
      />

      <h2>Built-in Templates</h2>

      <div className="grid gap-3 my-4">
        <div className="p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">mailer.sendWelcome(to, name)</code>
        </div>
        <div className="p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">mailer.sendPasswordReset(to, token)</code>
        </div>
        <div className="p-3 bg-zinc-900/50 rounded-lg">
          <code className="text-yellow-400">mailer.sendEmailVerification(to, token)</code>
        </div>
      </div>

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><Link href={`/${locale}/docs/packages/queue`}>{isSpanish ? 'Cola' : 'Queue'}</Link> - {isSpanish ? 'Cola de correos' : 'Email queue'}</li>
        <li><Link href={`/${locale}/docs/services`}>{isSpanish ? 'Servicios' : 'Services'}</Link> - {isSpanish ? 'Lógica de negocio' : 'Business logic'}</li>
      </ul>
    </>
  );
}
