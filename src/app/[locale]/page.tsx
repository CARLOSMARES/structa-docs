import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { ArrowRight, Zap, Shield, Code, Layers, Globe, Cpu } from "lucide-react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export default function HomePage() {
  const t = useTranslations();
  const locale = useLocale();

  const features = [
    {
      icon: Cpu,
      key: 'rustPowered',
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Layers,
      key: 'modular',
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: Shield,
      key: 'di',
      color: "from-blue-500 to-indigo-500",
    },
    {
      icon: Globe,
      key: 'protocols',
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Code,
      key: 'guards',
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: Zap,
      key: 'flexible',
      color: "from-yellow-500 to-orange-500",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <header className="border-b border-zinc-800/50 bg-[#0a0a0a]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href={`/${locale}`} className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/25 group-hover:shadow-emerald-500/40 transition-all">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="font-bold text-2xl text-zinc-100 group-hover:text-emerald-400 transition-colors">Structa</span>
            </Link>
            <div className="flex items-center gap-6">
              <nav className="flex items-center gap-6">
                <Link href={`/${locale}/docs`} className="text-sm font-medium text-zinc-400 hover:text-emerald-400 transition-colors">
                  {t('navigation.docs')}
                </Link>
                <Link
                  href={`/${locale}/docs`}
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-5 py-2.5 rounded-xl font-medium hover:from-emerald-500 hover:to-teal-500 transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30"
                >
                  {t('hero.getStarted')}
                </Link>
              </nav>
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </header>

      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-100" />
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-emerald-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-teal-500/10 rounded-full blur-[100px]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-sm font-medium mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            {locale === 'es' ? 'Ahora disponible en npm' : 'Now available on npm'}
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-zinc-100 mb-6 tracking-tight">
            {t('hero.title')}
            <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(16,185,129,0.4)]">
              {t('hero.subtitle')}
            </span>
          </h1>

          <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            {t('hero.description')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={`/${locale}/docs/first-steps/installation`}
              className="group flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-emerald-500 hover:to-teal-500 transition-all shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/30"
            >
              {t('hero.getStarted')}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="https://github.com/CARLOSMARES/structa"
              target="_blank"
              className="flex items-center gap-2 px-8 py-4 border border-zinc-700 text-zinc-300 rounded-xl font-semibold text-lg hover:bg-zinc-800/50 hover:border-zinc-600 transition-all bg-zinc-900/50"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              {t('hero.viewOnGithub')}
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-4">
              {t('features.title')}
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              {locale === 'es' 
                ? 'Todo lo que necesitas para construir APIs listas para producción, con una excelente experiencia de desarrollo.'
                : 'Everything you need to build production-ready APIs, with excellent developer experience.'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.key}
                className="group relative p-6 bg-zinc-900/80 rounded-2xl border border-zinc-800 hover:border-emerald-500/30 transition-all hover:shadow-2xl hover:shadow-emerald-500/5 hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className={`relative inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} mb-4 shadow-lg`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="relative text-lg font-semibold text-zinc-100 mb-2">
                  {t(`features.${feature.key}.title`)}
                </h3>
                <p className="relative text-zinc-400 leading-relaxed">
                  {t(`features.${feature.key}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-zinc-900/50 to-[#0a0a0a]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-6">
                {locale === 'es' ? 'Familiar, pero Potente' : 'Familiar, Yet Powerful'}
              </h2>
              <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
                {locale === 'es' 
                  ? 'Si has usado NestJS, te sentirás como en casa. Pero con Structa, obtienes los beneficios de rendimiento de la compilación en Rust y una experiencia de desarrollo optimizada.'
                  : 'If you have used NestJS, you will feel right at home. But with Structa, you get the performance benefits of Rust compilation and a streamlined developer experience.'}
              </p>
              <Link
                href={`/${locale}/docs/first-steps/quick-start`}
                className="inline-flex items-center gap-2 text-emerald-400 font-semibold hover:text-emerald-300 transition-colors group"
              >
                {locale === 'es' ? 'Construye tu primera API' : 'Build your first API'}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-2xl blur-xl" />
              <div className="relative bg-zinc-950 rounded-2xl overflow-hidden shadow-2xl border border-zinc-800">
                <div className="flex items-center gap-2 px-4 py-3 bg-zinc-900/80 border-b border-zinc-800">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="ml-2 text-sm text-zinc-500">users.controller.structa</span>
                </div>
                <pre className="p-6 text-sm overflow-x-auto">
                  <code className="text-zinc-300">{`import { Controller, Get, Post } from '@structa/http';

@Controller('users')
export class UsersController {
  @Get()
  findAll(): User[] {
    return this.usersService.findAll();
  }

  @Post()
  create(@Body() dto: CreateUserDto): User {
    return this.usersService.create(dto);
  }
}`}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-500/5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-4">
              {locale === 'es' ? 'Comenzar es Fácil' : 'Getting Started is Easy'}
            </h2>
            <p className="text-lg text-zinc-400">
              {locale === 'es' 
                ? 'Usa el CLI de Structa para crear tu proyecto en segundos.'
                : 'Use the Structa CLI to bootstrap your project in seconds.'}
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            <div className="bg-zinc-900/80 rounded-2xl p-8 font-mono text-sm border border-zinc-800 shadow-2xl shadow-emerald-500/5">
              <div className="text-zinc-500 mb-4"># {locale === 'es' ? 'Instalar el CLI' : 'Install the CLI'}</div>
              <div className="text-emerald-400 mb-6">npm install -g @structa/cli</div>
              
              <div className="text-zinc-500 mb-4"># {locale === 'es' ? 'Crear un nuevo proyecto' : 'Create a new project'}</div>
              <div className="text-emerald-400 mb-6">structa init my-api</div>
              
              <div className="text-zinc-500 mb-4"># {locale === 'es' ? 'Iniciar desarrollo' : 'Start development'}</div>
              <div className="text-emerald-400">structa dev</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="font-bold text-zinc-100">Structa</span>
            </div>
            <p className="text-sm text-zinc-500">
              {t('footer.license')}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
