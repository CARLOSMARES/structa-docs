"use client";

import { CodeBlock, Callout } from "@/components/docs/CodeBlock";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function ORMPage() {
  const t = useTranslations('orm');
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
        <code>structa add @structa/orm</code>
      </Callout>

      <h2>{t('setup')}</h2>

      <CodeBlock
        title="structa.config.json"
        language="json"
        code={`{
  "database": {
    "type": "sqlite",
    "filename": "./data.db"
  }
}`}
      />

      <h2>{t('entities')}</h2>

      <CodeBlock
        title="entities/User.structa"
        language="structa"
        code={`entity User {
    @PrimaryGeneratedColumn()
    id

    @Column({ length: 100 })
    name

    @Column({ unique: true })
    email

    @Column()
    password

    @CreateDateColumn()
    createdAt

    @UpdateDateColumn()
    updatedAt
}`}
      />

      <h2>{t('repository')}</h2>

      <CodeBlock
        title="src/user.repository.structa"
        language="structa"
        code={`repository UserRepository {
    @Inject("DataSource")
    dataSource
    
    async findAll() {
        return await this.dataSource
            .getRepository(User)
            .find()
    }
    
    async findById(id) {
        return await this.dataSource
            .getRepository(User)
            .findOne({ where: { id } })
    }
    
    async save(data) {
        return await this.dataSource
            .getRepository(User)
            .save(data)
    }
    
    async delete(id) {
        return await this.dataSource
            .getRepository(User)
            .delete(id)
    }
}`}
      />

      <h2>{t('migrations')}</h2>

      <CodeBlock
        language="bash"
        code={`# Create migration
structa orm migrate --create add_users

# Run migrations
structa orm migrate

# Rollback
structa orm migrate --rollback`}
      />

      <h2>{t('nextSteps')}</h2>
      <ul>
        <li><Link href={`/${locale}/docs/packages/validation`}>{isSpanish ? 'Validación' : 'Validation'}</Link> - {isSpanish ? 'Valida datos de entrada' : 'Validate input data'}</li>
        <li><Link href={`/${locale}/docs/packages/cache`}>{isSpanish ? 'Caché' : 'Cache'}</Link> - {isSpanish ? 'Mejora el rendimiento' : 'Improve performance'}</li>
      </ul>
    </>
  );
}
