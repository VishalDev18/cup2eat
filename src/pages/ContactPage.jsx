import { useState } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, MapPin, MessageCircle, Send } from 'lucide-react';
import { contactPage } from '../content/pages';
import { site } from '../content/site';
import { getIcon } from '../lib/icons';
import { buildFormWhatsAppUrl, buildWhatsAppUrl } from '../lib/whatsapp';
import { trackEvent } from '../lib/analytics';
import { SeoHead } from '../components/seo/SeoHead';
import { PageTransition } from '../components/layout/PageTransition';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input, Select, Textarea } from '../components/ui/Input';
import { Reveal } from '../components/ui/Reveal';

const INITIAL_VALUES = {
  name: '',
  phone: '',
  email: '',
  businessType: '',
  quantity: '',
  message: '',
};

const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || '';

export default function ContactPage() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error | unconfigured

  const { form, infoCards, whatsappCard } = contactPage;

  const validate = () => {
    const nextErrors = {};
    const v = form.validation;

    if (!values.name.trim()) nextErrors.name = v.nameRequired;

    const digits = values.phone.replace(/\D/g, '');
    if (!values.phone.trim()) {
      nextErrors.phone = v.phoneRequired;
    } else if (digits.length < 7) {
      nextErrors.phone = v.phoneInvalid;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim()) {
      nextErrors.email = v.emailRequired;
    } else if (!emailRegex.test(values.email.trim())) {
      nextErrors.email = v.emailInvalid;
    }

    if (!values.businessType) nextErrors.businessType = v.businessTypeRequired;
    if (!values.quantity) nextErrors.quantity = v.quantityRequired;
    if (!values.message.trim()) nextErrors.message = v.messageRequired;

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field) => (event) => {
    const nextVal = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextVal }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    if (!FORM_ENDPOINT || FORM_ENDPOINT.includes('your-form-id')) {
      setStatus('unconfigured');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setStatus('success');
      trackEvent('bulk_quote_submit', { quantity: values.quantity });
    } catch {
      setStatus('error');
    }
  };

  const resetForm = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setStatus('idle');
  };

  const whatsappFallbackUrl = buildFormWhatsAppUrl(values);

  return (
    <PageTransition>
      <SeoHead
        title={contactPage.seo.title}
        description={contactPage.seo.description}
        path="/contact"
      />

      {/* Header */}
      <section className="bg-organic-glow bg-brand-cream pb-10 pt-28 sm:pb-14 sm:pt-36">
        <Container className="max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-brand-green-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-green">
            {contactPage.eyebrow}
          </span>
          <h1 className="mt-4 font-heading text-fluid-hero font-extrabold text-brand-charcoal">
            {contactPage.title}
          </h1>
          <p className="mt-4 text-fluid-lead text-brand-muted">
            {contactPage.subtitle}
          </p>
        </Container>
      </section>

      <Section tone="white" className="pt-10 sm:pt-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Form Column */}
          <Reveal className="lg:col-span-7">
            <Card className="border-brand-green/10 bg-brand-cream/40 p-6 sm:p-9">
              <h2 className="font-heading text-2xl font-bold text-brand-charcoal">
                {form.heading}
              </h2>
              <p className="mt-1.5 text-sm text-brand-muted">{form.subheading}</p>

              {status === 'success' ? (
                <div
                  role="status"
                  className="mt-6 rounded-3xl border border-brand-green/20 bg-brand-green-light p-6 text-center sm:p-8"
                >
                  <CheckCircle2
                    className="mx-auto h-12 w-12 text-brand-green"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-heading text-xl font-bold text-brand-green-dark">
                    {form.successTitle}
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-brand-charcoal/85 sm:text-base">
                    {form.successBody}
                  </p>
                  <Button variant="green" size="md" className="mt-6" onClick={resetForm}>
                    {form.sendAnotherLabel}
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Input
                      id="contact-name"
                      label={form.fields.name.label}
                      placeholder={form.fields.name.placeholder}
                      value={values.name}
                      onChange={handleChange('name')}
                      error={errors.name}
                      autoComplete="name"
                    />
                    <Input
                      id="contact-phone"
                      type="tel"
                      label={form.fields.phone.label}
                      placeholder={form.fields.phone.placeholder}
                      value={values.phone}
                      onChange={handleChange('phone')}
                      error={errors.phone}
                      autoComplete="tel"
                    />
                  </div>

                  <Input
                    id="contact-email"
                    type="email"
                    label={form.fields.email.label}
                    placeholder={form.fields.email.placeholder}
                    value={values.email}
                    onChange={handleChange('email')}
                    error={errors.email}
                    autoComplete="email"
                  />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Select
                      id="contact-business-type"
                      label={form.fields.businessType.label}
                      placeholder={form.fields.businessType.placeholder}
                      options={form.fields.businessType.options}
                      value={values.businessType}
                      onChange={handleChange('businessType')}
                      error={errors.businessType}
                    />
                    <Select
                      id="contact-quantity"
                      label={form.fields.quantity.label}
                      placeholder={form.fields.quantity.placeholder}
                      options={form.fields.quantity.options}
                      value={values.quantity}
                      onChange={handleChange('quantity')}
                      error={errors.quantity}
                    />
                  </div>

                  <Textarea
                    id="contact-message"
                    rows={4}
                    label={form.fields.message.label}
                    placeholder={form.fields.message.placeholder}
                    value={values.message}
                    onChange={handleChange('message')}
                    error={errors.message}
                  />

                  {(status === 'error' || status === 'unconfigured') && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      <div>
                        {status === 'error' && (
                          <p className="font-semibold mb-0.5">{form.errorTitle}</p>
                        )}
                        <p>
                          {status === 'unconfigured'
                            ? form.missingEndpointNotice
                            : form.errorBody}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={status === 'submitting'}
                      className="flex-1"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      {status === 'submitting' ? form.submittingLabel : form.submitLabel}
                    </Button>
                    <Button
                      href={whatsappFallbackUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      variant="outline"
                      size="lg"
                      onClick={() => trackEvent('whatsapp_click', { source: 'contact_fallback' })}
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      {form.whatsappFallbackLabel}
                    </Button>
                  </div>
                </form>
              )}
            </Card>
          </Reveal>

          {/* Info Column */}
          <Reveal delay={0.1} className="space-y-6 lg:col-span-5">
            <Card className="bg-brand-cream/40">
              <h2 className="font-heading text-xl font-bold text-brand-charcoal">
                {contactPage.infoHeading}
              </h2>
              <div className="mt-5 space-y-4">
                {infoCards.map((item) => {
                  const Icon = getIcon(item.icon);
                  const content = (
                    <div className="flex items-start gap-3.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-green-light text-brand-green">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-brand-charcoal sm:text-base">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );

                  return item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      className="block rounded-2xl p-2 -m-2 transition-colors hover:bg-white"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={item.label}>{content}</div>
                  );
                })}
              </div>

              <div className="mt-6 border-t border-brand-brown/10 pt-5">
                <h3 className="flex items-center gap-2 font-heading text-sm font-bold text-brand-charcoal">
                  <MapPin className="h-4 w-4 text-brand-green" aria-hidden="true" />
                  {contactPage.addressHeading}
                </h3>
                <address className="mt-2 not-italic text-sm leading-relaxed text-brand-muted">
                  {site.contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </Card>

            {/* Quick WhatsApp Card */}
            <div className="rounded-3xl bg-leaf-gradient p-6 text-white shadow-card">
              <h3 className="font-heading text-xl font-bold">{whatsappCard.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/90">{whatsappCard.body}</p>
              <Button
                href={buildWhatsAppUrl(whatsappCard.message)}
                target="_blank"
                rel="noreferrer noopener"
                variant="cream"
                size="md"
                className="mt-5 w-full"
                onClick={() => trackEvent('whatsapp_click', { source: 'contact_card' })}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {whatsappCard.buttonLabel}
              </Button>
            </div>

            {/* Map Embed */}
            <Card padding="p-2" className="overflow-hidden">
              <iframe
                title={site.contact.mapLabel}
                src={site.contact.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-60 w-full rounded-2xl border-0"
              />
              <div className="px-3 py-2 text-right">
                <a
                  href={site.contact.mapLink}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-green hover:underline"
                >
                  {contactPage.mapLinkLabel}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Card>
          </Reveal>
        </div>
      </Section>
    </PageTransition>
  );
}
