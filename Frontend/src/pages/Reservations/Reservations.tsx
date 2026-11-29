import { BrandIcon, Button, Card, ChipToggle, Container, Eyebrow, Label, PageHero, Photo, Section, SectionTitle, TextField } from '../../components';
import { usePageMeta } from '../../hooks/usePageMeta';
import { pages } from '../../data/seo';
import { img } from '../../data/images';
import { site } from '../../data/site';
import { useLang } from '../../i18n/context';
import { T } from '../../i18n/T';
import type { MouseEvent } from 'react';
import { GROUP_SIZES, QUICK_SIZES, useGroupBooking, useToday, useTableBooking, type BookingField, type Meal } from './useBookingForms';
import styles from './Reservations.module.css';
import { reveal, useScrollReveal } from '../../hooks/useScrollReveal';

/**
 * Click guard for the WhatsApp buttons: if anything required is missing,
 * stay on the page, show the errors and move focus to the first problem field.
 */
function guardWhatsApp(attempt: () => BookingField[], fieldIds: Record<BookingField, string>, order: BookingField[]) {
  return (e: MouseEvent<HTMLAnchorElement>) => {
    const invalid = attempt();
    if (invalid.length === 0) return; // valid — let the link open WhatsApp
    e.preventDefault();
    const first = order.find((f) => invalid.includes(f));
    const el = first && document.getElementById(fieldIds[first]);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.focus({ preventScroll: true });
    }
  };
}

const FIX_FIELDS = {
  en: 'Please fill in the highlighted fields first.',
  ru: 'Сначала заполните отмеченные поля.',
};

const MEAL_OPTIONS: { id: Meal; name: { en: string; ru: string }; note: { en: string; ru: string } }[] = [
  {
    id: 'breakfast',
    name: { en: 'Breakfast', ru: 'Завтрак' },
    note: { en: 'Eggs, pancakes, smoothie bowls & coffee', ru: 'Яйца, панкейки, смузи-боулы и кофе' },
  },
  {
    id: 'fullMenu',
    name: { en: 'Full menu', ru: 'Основное меню' },
    note: { en: 'Seafood, grills, curries & more — lunch through dinner', ru: 'Морепродукты, гриль, карри и многое другое — с обеда до ужина' },
  },
];

function TableBooking() {
  const { lang, t } = useLang();
  const ru = lang === 'ru';
  const b = useTableBooking(lang);
  const service = site.service[b.meal];
  // Out-of-range shows straight away; an empty time only after a submit attempt.
  const timeError = b.errors.time
    ? t(b.errors.time)
    : b.timeOutOfRange
      ? t({
          en: `Please choose a time between ${service.from} and ${service.last}.`,
          ru: `Выберите время с ${service.from} до ${service.last}.`,
        })
      : undefined;
  const tableHasErrors = Object.keys(b.errors).length > 0;
  const today = useToday();

  return (
    <Section id="table" pad="none" innerClassName={styles.tableSection}>
      <Card tone="cream" pad="xl" square className={styles.formCard} {...reveal()}>
        <Eyebrow className={styles.formEyebrow}>
          <T en="TABLE BOOKING" ru="БРОНЬ СТОЛИКА" />
        </Eyebrow>
        <SectionTitle className={styles.formTitle}>
          <T en="Reserve a table" ru="Забронировать столик" />
        </SectionTitle>
        <p className={styles.formSub}>
          <T en="For up to 14 guests. Bigger party? See group bookings below." ru="До 14 гостей. Компания больше? Смотрите групповые брони ниже." />
        </p>

        <div className={styles.form}>
          {/* Guests */}
          <div>
            <Label id="lbl-size" className={styles.blockLabel}>
              <T en="NUMBER OF GUESTS" ru="КОЛИЧЕСТВО ГОСТЕЙ" />
            </Label>
            <div role="group" aria-labelledby="lbl-size" className={styles.guests}>
              <div className={styles.stepper}>
                <button type="button" onClick={b.decrement} aria-label="Fewer guests" disabled={b.size <= 1} className={styles.stepMinus}>
                  −
                </button>
                <output aria-live="polite" className={styles.stepValue}>
                  {b.size}
                </output>
                <button type="button" onClick={b.increment} aria-label="More guests" disabled={b.size >= 14} className={styles.stepPlus}>
                  +
                </button>
              </div>
              <div className={styles.chipRow}>
                {QUICK_SIZES.map((n) => (
                  <ChipToggle key={n} pressed={b.size === n} onClick={() => b.setSize(n)}>
                    {n}
                  </ChipToggle>
                ))}
              </div>
            </div>
          </div>

          {/* Date + name */}
          <div className={styles.fieldGrid}>
            <TextField
              id="table-date"
              type="date"
              min={today || undefined}
              required
              label={<T en="DATE" ru="ДАТА" />}
              value={b.date}
              onChange={b.setDate}
              error={b.errors.date && t(b.errors.date)}
            />
            <TextField
              id="table-name"
              required
              label={<T en="YOUR NAME" ru="ВАШЕ ИМЯ" />}
              value={b.name}
              onChange={b.setName}
              placeholder={ru ? 'Как к вам обращаться' : 'Who is the booking for?'}
              error={b.errors.name && t(b.errors.name)}
            />
          </div>

          {/* Breakfast or full menu, then any time inside that window */}
          <div>
            <Label id="lbl-meal" className={styles.blockLabel}>
              <T en="COMING FOR" ru="ВЫ ПРИДЁТЕ НА" />
            </Label>
            <div role="group" aria-labelledby="lbl-meal" className={styles.meals}>
              {MEAL_OPTIONS.map((m) => {
                const on = b.meal === m.id;
                const w = site.service[m.id];
                return (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => b.setMeal(m.id)}
                    className={[styles.meal, on && styles.mealOn].filter(Boolean).join(' ')}
                  >
                    <span className={styles.mealHead}>
                      <span className={styles.mealName}>{t(m.name)}</span>
                      <span className={styles.mealHours}>
                        {w.from} – {w.servedUntil}
                      </span>
                    </span>
                    <span className={styles.mealNote}>{t(m.note)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="table-time" className={styles.blockLabel}>
              <Label>
                <T en="TIME" ru="ВРЕМЯ" />
              </Label>
            </label>
            <div className={styles.timeRow}>
              <input
                id="table-time"
                type="time"
                step={900}
                min={service.from}
                max={service.last}
                value={b.time}
                onChange={(e) => b.setTime(e.target.value)}
                required
                aria-describedby="table-time-hint"
                aria-invalid={timeError ? true : undefined}
                className={[styles.timeInput, timeError && styles.timeInvalid].filter(Boolean).join(' ')}
              />
              <span id="table-time-hint" role="status" className={timeError ? styles.timeWarning : styles.hint}>
                {timeError
                  ? timeError
                  : b.meal === 'breakfast'
                    ? t({
                        en: `Any time ${service.from} – ${service.last} · breakfast is served until ${service.servedUntil}`,
                        ru: `Любое время с ${service.from} до ${service.last} · завтрак до ${service.servedUntil}`,
                      })
                    : t({
                        en: `Any time ${service.from} – ${service.last} · kitchen open until ${service.servedUntil}`,
                        ru: `Любое время с ${service.from} до ${service.last} · кухня работает до ${service.servedUntil}`,
                      })}
              </span>
            </div>
          </div>

          <TextField
            multiline
            label={<T en="SPECIAL REQUESTS (OPTIONAL)" ru="ПОЖЕЛАНИЯ (НЕОБЯЗАТЕЛЬНО)" />}
            value={b.notes}
            onChange={b.setNotes}
            placeholder={ru ? 'Например: детский стул, день рождения, тихий столик в углу' : 'e.g. high chair, birthday, quiet corner table'}
          />

          <div className={styles.submitRow}>
            <Button
              href={b.link}
              onClick={guardWhatsApp(b.attempt, { date: 'table-date', name: 'table-name', time: 'table-time' }, ['date', 'name', 'time'])}
              variant="teal"
              size="xl"
              brand="whatsapp"
              glow
              hover="orange"
            >
              <T en="CONTINUE ON WHATSAPP" ru="ПРОДОЛЖИТЬ В WHATSAPP" />
            </Button>
            <span role="status" className={tableHasErrors ? styles.timeWarning : styles.hint}>
              {tableHasErrors ? (
                t(FIX_FIELDS)
              ) : (
                <T en="Opens WhatsApp with your request ready to send." ru="Откроется WhatsApp с готовым сообщением." />
              )}
            </span>
          </div>
        </div>
      </Card>

      <aside className={styles.aside} {...reveal(120)}>
        <Card tone="dark" pad="md" square>
          <div className={styles.previewLabel}>
            <T en="YOUR WHATSAPP MESSAGE" ru="ВАШЕ СООБЩЕНИЕ В WHATSAPP" />
          </div>
          <div className={styles.previewBubble} aria-live="polite">
            <MessagePreview text={b.message} />
          </div>
          <ol className={styles.howTo}>
            {[
              { en: 'Choose guests, date and time', ru: 'Выберите гостей, дату и время' },
              { en: 'Tap “Continue on WhatsApp” and send', ru: 'Нажмите «Продолжить в WhatsApp» и отправьте' },
              { en: 'We reply in the chat to confirm', ru: 'Мы ответим в чате и подтвердим бронь' },
            ].map((s, i) => (
              <li key={s.en}>
                <span className={styles.howToNum}>{i + 1}</span>
                <span>
                  <T {...s} />
                </span>
              </li>
            ))}
          </ol>
        </Card>
        <Photo src={img.coupleDining} sizes="(max-width: 1100px) 90vw, 530px" alt="A couple dining under the lanterns" position="50% 40%" className={styles.asidePhoto} />
      </aside>
    </Section>
  );
}

function GroupBooking() {
  const { lang, t } = useLang();
  const ru = lang === 'ru';
  const g = useGroupBooking(lang);
  const today = useToday();

  return (
    <Section id="groups" tone="butter" pad="md">
      <div className={styles.groupIntro}>
        <div className={styles.groupCopy} {...reveal()}>
          <Eyebrow>
            <T en="GROUPS & COACH TOURS" ru="ГРУППЫ И АВТОБУСНЫЕ ТУРЫ" />
          </Eyebrow>
          <SectionTitle>
            <T en={<>Arriving by the <em>busload?</em></>} ru={<>Приезжаете <em>целым автобусом?</em></>} />
          </SectionTitle>
          <p className={styles.groupLead}>
            <T
              en="Tour groups, coach trips and big celebrations of 15 to 40+ guests are welcome. Let us know your numbers and arrival time, and we'll have the tables set and the grill going before your bus pulls in."
              ru="Ждём туристические группы, автобусные экскурсии и большие компании от 15 до 40+ гостей. Сообщите число гостей и время прибытия — к приезду автобуса столы будут накрыты, а гриль уже разожжён."
            />
          </p>
          <ul className={styles.bullets}>
            <li>
              <T en="Tables prepared before you arrive" ru="Столы готовы к вашему приезду" />
            </li>
            <li>
              <T en="Ask us about set menus and seafood platters for the group" ru="Спросите о сет-меню и сетах морепродуктов для группы" />
            </li>
            <li>
              <T en="Coach parking will be informed" ru="Информация о парковке автобуса будет предоставлена" />
            </li>
          </ul>
        </div>
        <div className={styles.groupPhotos} {...reveal(120)}>
          <Photo src={img.coachBus} sizes="(max-width: 1100px) 57vw, 440px" alt="A large white coach bus" className={styles.busPhoto} />
          <Photo src={img.guestsThumbsUp} sizes="(max-width: 1100px) 28vw, 220px" alt="A group of guests giving a thumbs up at dinner" className={styles.groupPhoto} />
        </div>
      </div>

      <Card tone="cream" pad="xl" className={styles.groupCard} {...reveal()}>
        <div className={styles.groupForm}>
          <div>
            <Label id="lbl-group" className={styles.blockLabel}>
              <T en="GROUP SIZE" ru="РАЗМЕР ГРУППЫ" />
            </Label>
            <div role="group" aria-labelledby="lbl-group" className={styles.groupSizes}>
              {GROUP_SIZES.map((n) => {
                const on = g.size === n;
                return (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={on}
                    onClick={() => g.setSize(n)}
                    className={[styles.groupSize, on && styles.groupSizeOn].filter(Boolean).join(' ')}
                  >
                    <span className={styles.groupSizeNum}>{n}</span>
                    <span className={styles.groupSizeLabel}>
                      <T en="GUESTS" ru="ГОСТЕЙ" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.groupFields}>
            <TextField
              id="group-date"
              type="date"
              min={today || undefined}
              required
              label={<T en="DATE" ru="ДАТА" />}
              value={g.date}
              onChange={g.setDate}
              error={g.errors.date && t(g.errors.date)}
            />
            <TextField
              id="group-time"
              type="time"
              step={900}
              min={g.window.from}
              max={g.window.last}
              required
              label={<T en="ARRIVAL TIME" ru="ВРЕМЯ ПРИБЫТИЯ" />}
              value={g.time}
              onChange={g.setTime}
              error={g.errors.time && t(g.errors.time)}
            />
            <TextField
              id="group-name"
              required
              label={<T en="GROUP / TOUR NAME" ru="ГРУППА / ТУР" />}
              value={g.name}
              onChange={g.setName}
              placeholder={ru ? 'Туроператор или название группы' : 'Tour operator or group name'}
              error={g.errors.name && t(g.errors.name)}
            />
          </div>

          <TextField
            multiline
            label={<T en="ANYTHING WE SHOULD KNOW? (OPTIONAL)" ru="ЧТО НАМ СТОИТ ЗНАТЬ? (НЕОБЯЗАТЕЛЬНО)" />}
            value={g.notes}
            onChange={g.setNotes}
            placeholder={ru ? 'Диеты, сет-меню, раздельные счета…' : 'Dietary needs, set menu, separate bills…'}
          />

          <div className={styles.submitRow}>
            <Button
              href={g.link}
              onClick={guardWhatsApp(g.attempt, { date: 'group-date', time: 'group-time', name: 'group-name' }, ['date', 'time', 'name'])}
              variant="dark"
              size="xl"
              brand="whatsapp"
              glow
              hover="orange"
            >
              <T en="REQUEST GROUP BOOKING ON WHATSAPP" ru="ЗАПРОСИТЬ ГРУППОВУЮ БРОНЬ В WHATSAPP" />
            </Button>
            {Object.keys(g.errors).length > 0 && (
              <span role="status" className={styles.timeWarning}>
                {t(FIX_FIELDS)}
              </span>
            )}
          </div>
        </div>

        <div className={styles.groupPreview}>
          <Label>
            <T en="MESSAGE PREVIEW" ru="ПРЕДПРОСМОТР СООБЩЕНИЯ" />
          </Label>
          <div className={styles.groupBubble} aria-live="polite">
            <MessagePreview text={g.message} />
          </div>
          <p className={styles.hint}>
            <T
              en="For groups we usually confirm within [time frame]. Larger than 40? Just write the number in your message."
              ru="Группы мы обычно подтверждаем в течение [срок]. Больше 40 человек? Просто укажите число в сообщении."
            />
          </p>
        </div>
      </Card>
    </Section>
  );
}

export default function Reservations() {
  usePageMeta(pages.reservations);
  const revealRef = useScrollReveal<HTMLDivElement>();

  return (
    // display: contents — the wrapper only scopes the scroll reveal, it adds no box
    <div ref={revealRef} style={{ display: 'contents' }}>
      <PageHero
        image={img.reservationsHero}
        imageAlt="A guest smiling over a seafood cocktail by lantern light"
        imagePosition="50% 40%"
        shade={0.72}
        eyebrow={<T en="RESERVATIONS" ru="БРОНИРОВАНИЕ" />}
        title={<T en={<>Save a table <em>steps from the sea</em></>} ru={<>Столик <em>в шаге от моря</em></>} />}
        intro={
          <T
            en="For two, for the family, or for a whole coach of travellers — tell us when you're coming and we'll have your table ready."
            ru="Для двоих, для всей семьи или для целого автобуса путешественников — скажите, когда придёте, и мы подготовим столик."
          />
        }
      />

      {/* ---------- WhatsApp notice ---------- */}
      <Container className={styles.noticeWrap}>
        <div className={styles.notice} {...reveal()}>
          <span aria-hidden="true" className={styles.noticeIcon}>
            <BrandIcon name="whatsapp" size={56} />
          </span>
          <div className={styles.noticeBody}>
            <div className={styles.noticeTitle}>
              <T en="All bookings are confirmed on WhatsApp" ru="Все брони подтверждаются в WhatsApp" />
            </div>
            <p className={styles.noticeText}>
              <T
                en="This page doesn't take bookings itself. Fill in your details, tap the button, and WhatsApp opens with your request already written — send it and our team will reply to confirm."
                ru="Сам сайт не принимает брони. Заполните данные, нажмите кнопку — откроется WhatsApp с готовым сообщением. Отправьте его, и наша команда ответит для подтверждения."
              />
            </p>
          </div>
          <a href={site.social.whatsapp} target="_blank" rel="noopener noreferrer" className={styles.noticeNumber}>
            WHATSAPP · {site.phoneDisplay}
          </a>
        </div>
      </Container>

      <TableBooking />
      <GroupBooking />
      <div className={styles.spacer} />
    </div>
  );
}

/** Shows a WhatsApp message as WhatsApp will: *text* becomes bold. Everything stays plain React text. */
function MessagePreview({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*\n]+\*)/).map((part, i) =>
        part.length > 2 && part.startsWith('*') && part.endsWith('*') ? <strong key={i}>{part.slice(1, -1)}</strong> : part,
      )}
    </>
  );
}
