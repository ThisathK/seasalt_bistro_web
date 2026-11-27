import { Button, PageHero } from '../../components';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { img } from '../../data/images';
import { T } from '../../i18n/T';

export default function NotFound() {
  useDocumentTitle({ en: 'Page not found — Seasalt Bistro', ru: 'Страница не найдена — Seasalt Bistro' });
  return (
    <PageHero
      image={img.canoeNight}
      imageAlt="The seafood canoe lit up in the open-air dining room at night"
      eyebrow={<T en="404" ru="404" />}
      title={<T en={<>Lost <em>at sea</em></>} ru={<>Потерялись <em>в море</em></>} />}
      intro={<T en="We couldn't find that page — let's get you back to dry land." ru="Мы не нашли эту страницу — давайте вернёмся на берег." />}
      actions={
        <Button to="/" variant="orange" arrow>
          <T en="BACK TO HOME" ru="НА ГЛАВНУЮ" />
        </Button>
      }
    />
  );
}
