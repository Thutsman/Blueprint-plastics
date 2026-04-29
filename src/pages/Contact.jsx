import { useState } from "react";
import PropTypes from "prop-types";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PageHero } from "@/components/shared/PageHero";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { contactForm, company, contactInfo, uiStrings } from "@/data/products";

const enquirySchema = z.object({
  name: z.string().min(1),
  company: z.string().optional(),
  email: z.string().email(),
  phone: z.string().optional(),
  category: z.string().min(1),
  message: z.string().min(20),
});

/**
 * Contact page with validated enquiry form (simulated submit; no backend).
 * @returns {JSX.Element}
 */
export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      category: "",
      message: "",
    },
  });

  const onSubmit = () =>
    new Promise((resolve) => {
      setSubmitted(false);
      setTimeout(() => {
        setSubmitted(true);
        reset();
        resolve();
      }, 900);
    });

  const breadcrumbs = [
    { label: uiStrings.breadcrumbHome, href: "/" },
    { label: uiStrings.contactPageTitle },
  ];

  const { aside } = contactForm;

  return (
    <>
      <PageHero title={uiStrings.contactPageTitle} breadcrumbs={breadcrumbs} />
      <div className="mx-auto max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:px-8">
        <div>
          <form
            className="space-y-6"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Field
                id="name"
                label={contactForm.labels.name}
                error={errors.name?.message}
                input={
                  <Input
                    id="name"
                    autoComplete="name"
                    {...register("name")}
                    aria-invalid={Boolean(errors.name)}
                  />
                }
              />
              <Field
                id="company"
                label={contactForm.labels.company}
                error={errors.company?.message}
                input={
                  <Input
                    id="company"
                    autoComplete="organization"
                    {...register("company")}
                  />
                }
              />
            </div>
            <Field
              id="email"
              label={contactForm.labels.email}
              error={errors.email?.message}
              input={
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  {...register("email")}
                  aria-invalid={Boolean(errors.email)}
                />
              }
            />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Field
                id="phone"
                label={contactForm.labels.phone}
                error={errors.phone?.message}
                input={
                  <Input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    {...register("phone")}
                  />
                }
              />
              <div className="space-y-2">
                <Label htmlFor="category">{contactForm.labels.category}</Label>
                <Controller
                  name="category"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value || undefined}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger
                        id="category"
                        aria-invalid={Boolean(errors.category)}
                      >
                        <SelectValue
                          placeholder={
                            contactForm.labels.categoryPlaceholder
                          }
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {contactForm.categories.map((c) => (
                          <SelectItem key={c.value} value={c.value}>
                            {c.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.category ? (
                  <p className="text-sm text-destructive" role="alert">
                    {contactForm.labels.categoryError}
                  </p>
                ) : null}
              </div>
            </div>
            <Field
              id="message"
              label={contactForm.labels.message}
              error={
                errors.message ? contactForm.labels.messageError : undefined
              }
              input={
                <Textarea
                  id="message"
                  rows={6}
                  {...register("message")}
                  aria-invalid={Boolean(errors.message)}
                />
              }
            />
            <Button
              type="submit"
              variant="navy"
              className="min-w-[11rem]"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? contactForm.labels.sending
                : contactForm.labels.submit}
            </Button>
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-900"
              >
                <p className="font-semibold">
                  {contactForm.labels.successTitle}
                </p>
                <p className="mt-2 text-green-800">
                  {contactForm.labels.successBody}
                </p>
              </div>
            ) : null}
          </form>
        </div>

        <aside>
          <Card className="border-blueprint-border">
            <CardHeader>
              <CardTitle className="text-blueprint-navy">
                {company.name}
              </CardTitle>
              <CardDescription>{aside.subtitle}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-blueprint-muted">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide">
                  {aside.emailLabel}
                </p>
                <a
                  className="font-medium text-blueprint-cyan underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-blueprint-cyan"
                  href={`mailto:${contactInfo.email}`}
                >
                  {contactInfo.email}
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide">
                  {aside.phoneLabel}
                </p>
                <a
                  className="font-medium text-blueprint-navy focus:outline-none focus:ring-2 focus:ring-blueprint-cyan"
                  href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                >
                  {contactInfo.phone}
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide">
                  {aside.addressLabel}
                </p>
                <p className="text-blueprint-navy">{contactInfo.addressLine}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide">
                  {aside.hoursLabel}
                </p>
                <p>{contactInfo.hours}</p>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </>
  );
}

function Field({ id, label, error, input }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {input}
      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

Field.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  error: PropTypes.string,
  input: PropTypes.node.isRequired,
};

Contact.propTypes = {};
