import { getMessages, getTranslations } from "next-intl/server";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container, Section } from "@/components/site/section";
import { ContactForm, type ContactFormCopy } from "@/components/home/contact-form";
import { licensedStates } from "@/content/site";

const goalKeys = ["buy", "refinance", "cash-out", "va", "invest", "other"] as const;

export async function Contact() {
  const t = await getTranslations("ContactSection");
  const tContact = await getTranslations("Contact");
  const tStates = await getTranslations("States");
  const messages = await getMessages();
  const { goals, ...form } = messages.ContactSection.form;

  const copy: ContactFormCopy = {
    ...form,
    callNow: t("callNow"),
    phoneHref: tContact("phoneHref"),
  };

  return (
    <Section id="contact-us" tone="console" space="lg">
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <h2 className="headline text-[clamp(2.6rem,6vw,5rem)]">{t("title")}</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">{t("body")}</p>

          <dl className="mt-10 space-y-6">
            <div className="flex gap-4">
              <Phone className="mt-1 size-5 shrink-0 text-accent-text" aria-hidden />
              <div>
                <dt className="sr-only">{t("callNow")}</dt>
                <dd>
                  <a href={tContact("phoneHref")} className="headline -my-1 inline-block py-1 text-3xl transition-colors hover:text-accent-text">
                    {tContact("phoneDisplay")}
                  </a>
                  <span className="mono-data mt-1 block text-muted-foreground">{tContact("phoneDigits")}</span>
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail className="mt-1 size-5 shrink-0 text-accent-text" aria-hidden />
              <div>
                <dt className="sr-only">{t("emailUs")}</dt>
                <dd>
                  <a href={`mailto:${tContact("email")}`} className="-my-3 inline-block py-3 break-all transition-colors hover:text-accent-text">
                    {tContact("email")}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <MapPin className="mt-1 size-5 shrink-0 text-accent-text" aria-hidden />
              <div>
                <dt className="label text-muted-foreground">{tContact("hq")}</dt>
                <dd className="mt-1">
                  {tContact("street")}
                  <br />
                  {tContact("city")}
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="mt-1 size-5 shrink-0 text-accent-text" aria-hidden />
              <div>
                <dt className="label text-muted-foreground">{tContact("hoursTitle")}</dt>
                <dd className="mt-1">
                  {tContact("hoursWeek")}, {tContact("hoursTime")}
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {tContact("afterHours")} <q className="text-bone">{tContact("afterHoursQuote")}</q>
                  </span>
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <ContactForm
          copy={copy}
          states={licensedStates.map((code) => ({ code, name: tStates(code) }))}
          goals={goalKeys.map((value) => ({ value, label: goals[value] }))}
        />
      </Container>
    </Section>
  );
}
