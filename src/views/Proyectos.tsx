import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { ArrowUpRight, Home } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import { useLocale } from '../context/LocaleContext';

const projects = [
  {
    name: 'Fischer Store Escobar',
    url: 'https://fischerstoreescobar.com.ar/',
    description: {
      es: 'Tienda oficial Fischer en Escobar.',
      en: 'Official Fischer store in Escobar.',
    },
  },
  {
    name: 'FinSync',
    url: 'https://finsync.ar/',
    description: {
      es: 'Software de gestión de operaciones financieras.',
      en: 'Software for managing financial operations.',
    },
  },
  {
    name: 'AdivinAR',
    url: 'https://adivinar.app/',
    description: {
      es: 'Juego tipo Akinator de famosos argentinos.',
      en: 'Akinator-style guessing game about Argentine celebrities.',
    },
  },
  {
    name: 'porracin.com',
    url: 'https://porracin.com/',
    description: {
      es: 'Sitio personal de Marco Porracin.',
      en: 'Personal site of Marco Porracin.',
    },
  },
  {
    name: 'FinUp',
    url: 'https://finup.ar/',
    description: {
      es: 'Gestión de créditos simplificada.',
      en: 'Simplified credit management.',
    },
  },
] as const;

const Proyectos: React.FC = () => {
  const { locale, t } = useLocale();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t('proyectos.title'),
    description: t('proyectos.subtitle'),
    inLanguage: locale,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: projects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: project.name,
        url: project.url,
      })),
    },
  };

  return (
    <>
      <PageMeta
        title={t('seo.proyectosTitle')}
        description={t('seo.proyectosDescription')}
        path="/proyectos"
        jsonLd={jsonLd}
      />
      <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center px-4 py-10 md:py-14">
        <header className="mb-8 text-center">
          <p className="hero-kicker">{t('proyectos.kicker')}</p>
          <h1 className="mb-2 text-[2rem] leading-tight font-extrabold tracking-tight sm:text-[2.6rem]">
            <span className="gradient-text">{t('proyectos.title')}</span>
          </h1>
          <p className="mx-auto max-w-xl opacity-80">{t('proyectos.subtitle')}</p>
        </header>

        <ul className="grid w-full gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <li
              key={project.url}
              className="rounded-2xl border border-white/10 bg-black/35 p-5 text-left shadow-[0_24px_60px_rgba(0,0,0,0.3)] backdrop-blur-[14px] transition-colors hover:border-white/25"
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 text-lg font-bold text-white no-underline"
              >
                <span className="break-words">{project.name}</span>
                <ArrowUpRight className="size-5 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <p className="mt-2 text-sm text-muted-foreground">
                {project.description[locale]}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-xs text-muted-foreground">{t('proyectos.note')}</p>

        <div className="mt-8 flex justify-center">
          <RouterLink to="/" className="cta-ghost inline-flex items-center gap-2 no-underline">
            <Home className="size-4" />
            {t('proyectos.backHome')}
          </RouterLink>
        </div>
      </main>
    </>
  );
};

export default Proyectos;
