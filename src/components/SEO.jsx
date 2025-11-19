import { useEffect } from 'react';
import { useLocale } from '../i18n/LocaleContext.jsx';

function resolveValue(value, locale) {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[locale] ?? value.en ?? '';
}

function upsertMetaTag(name, content) {
  if (!content) return;
  let tag = document.head.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function SEO({ title, description, keywords }) {
  const { locale } = useLocale();

  useEffect(() => {
    const resolvedTitle = resolveValue(title, locale);
    const resolvedDescription = resolveValue(description, locale);
    const resolvedKeywords = resolveValue(keywords, locale);

    if (resolvedTitle) {
      document.title = resolvedTitle;
    }
    upsertMetaTag('description', resolvedDescription);
    upsertMetaTag('keywords', resolvedKeywords);
  }, [locale, title, description, keywords]);

  return null;
}
