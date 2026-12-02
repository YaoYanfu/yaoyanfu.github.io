import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import clsx from 'clsx';
import {useLanguage, useTranslation} from '@site/src/context/LanguageContext';
import research from '@site/src/data/research';
import styles from './styles.module.css';

export default function ResearchCards({getLink, linkLabel, animate = false}) {
  const {lang} = useLanguage();
  const t = useTranslation();
  const mediaPath = useBaseUrl('/img/research/');
  const {collectAnchor} = useBrokenLinks();
  research.forEach(({id}) => collectAnchor(id));

  return (
    <div className={styles.list}>
      <svg className={styles.glassFilter} width="0" height="0" aria-hidden="true">
        <filter id="research-glass-rim" primitiveUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
          <feImage
            href={`${mediaPath}glass-displacement.png`}
            x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="displacement"
          />
          <feDisplacementMap in="SourceGraphic" in2="displacement" scale="0.33" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      {research.map((item, index) => {
        const {id, status, title, description, tags, preview} = item;
        const titleId = `research-title-${id}`;
        const link = getLink(item);
        return (
          <article
            key={id}
            id={id}
            className={clsx(styles.card, preview && styles.withPreview, animate && `anim-fade-up anim-d${index + 1}`)}
          >
            {preview && (
              <figure className={styles.preview}>
                <img
                  className={styles.image}
                  src={mediaPath + preview.image}
                  alt={preview.alt[lang]}
                  width={preview.width}
                  height={preview.height}
                  loading="lazy"
                />
                {preview.credit && <figcaption className={styles.credit}>{preview.credit[lang]}</figcaption>}
              </figure>
            )}
            <div className={styles.content}>
              <span className={styles.status}>{t(`research.status.${status}`)}</span>
              <h3 id={titleId} className={styles.title}>{title[lang]}</h3>
              <p className={styles.description}>{description[lang]}</p>
              <ul className={styles.tags}>
                {tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              {link && (
                <Link className={styles.link} to={link} aria-describedby={titleId}>{linkLabel}</Link>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
