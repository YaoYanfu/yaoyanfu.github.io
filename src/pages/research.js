import Layout from '@theme/Layout';
import ResearchCards from '@site/src/components/ResearchCards';
import {useLanguage, useTranslation} from '@site/src/context/LanguageContext';
import {publications} from '@site/src/data/research';
import styles from './research.module.css';

function ResearchLinks({links, lang}) {
  return (
    <div className={styles.links}>
      {links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label[lang]} ↗</a>)}
    </div>
  );
}

export default function Research() {
  const t = useTranslation();
  const {lang} = useLanguage();

  return (
    <Layout title={t('research.title')} description={t('research.subtitle')}>
      <main className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>{t('research.title')}</h1>
          <p className={styles.subtitle}>{t('research.subtitle')}</p>
        </header>
        <section>
          <h2 className={styles.sectionTitle}>{t('research.current')}</h2>
          <ResearchCards
            getLink={({id, preview}) => preview ? `/project#${id}` : null}
            linkLabel={t('research.preview')}
          />
        </section>
        <section className={styles.outputs}>
          <h2 className={styles.sectionTitle}>{t('research.outputs.title')}</h2>
          {publications.length > 0 ? publications.map((publication) => (
            <article key={publication.id} className={styles.publication}>
              <h3>{publication.title}</h3>
              <p>{publication.authors}</p>
              <p>{publication.venue} · {publication.year}</p>
              <ResearchLinks links={publication.links} lang={lang} />
            </article>
          )) : <p className={styles.outputNote}>{t('research.outputs.note')}</p>}
        </section>
      </main>
    </Layout>
  );
}
