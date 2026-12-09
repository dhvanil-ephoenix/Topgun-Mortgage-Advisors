"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Phone, Send } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export interface ContactFormCopy {
  title: string;
  name: string;
  namePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  phone: string;
  phonePlaceholder: string;
  state: string;
  statePlaceholder: string;
  goal: string;
  goalPlaceholder: string;
  message: string;
  messagePlaceholder: string;
  consent: string;
  consentPrefix: string;
  privacy: string;
  and: string;
  terms: string;
  submit: string;
  sending: string;
  successTitle: string;
  /** Contains `{name}`. */
  successBody: string;
  sendAnother: string;
  notLicensed: string;
  callNow: string;
  phoneHref: string;
  errors: Record<"name" | "email" | "phone" | "state" | "goal" | "consent", string>;
}

interface ContactFormProps {
  copy: ContactFormCopy;
  states: { code: string; name: string }[];
  goals: { value: string; label: string }[];
}

export function ContactForm({ copy, states, goals }: ContactFormProps) {
  const schema = z.object({
    name: z.string().trim().min(2, copy.errors.name),
    email: z.email(copy.errors.email),
    phone: z
      .string()
      .refine((v) => v.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "").length === 10, copy.errors.phone),
    state: z.string().min(1, copy.errors.state),
    goal: z.string().min(1, copy.errors.goal),
    message: z.string().max(2000).optional(),
    consent: z.literal(true, { error: copy.errors.consent }),
  });
  type Values = z.input<typeof schema>;

  const [sentTo, setSentTo] = useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", state: "", goal: "", message: "", consent: false as unknown as true },
  });

  const onSubmit = async (values: Values) => {
    // TODO(crm): send `values` to the client's CRM (e.g. a GoHighLevel inbound
    // webhook via a Server Action). Nothing is transmitted yet.
    await new Promise((r) => setTimeout(r, 500));
    setSentTo(values.name.split(" ")[0] ?? values.name);
  };

  if (sentTo) {
    return (
      <div role="status" className="raised-soft rounded-[var(--radius-card)] p-8">
        <CheckCircle2 className="size-8 text-accent-text" aria-hidden />
        <h3 className="headline mt-5 text-3xl">{copy.successTitle}</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          {copy.successBody.replace("{name}", sentTo)}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild variant="primary" size="lg">
            <a href={copy.phoneHref}>
              <Phone aria-hidden />
              {copy.callNow}
            </a>
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => {
              reset();
              setSentTo(null);
            }}
          >
            {copy.sendAnother}
          </Button>
        </div>
      </div>
    );
  }

  const fieldError = (key: keyof typeof copy.errors) =>
    errors[key]?.message ? (
      <p id={`${key}-error`} className="mt-1.5 text-xs text-destructive">
        {String(errors[key]?.message)}
      </p>
    ) : null;
  const describedBy = (key: keyof typeof copy.errors) => (errors[key] ? `${key}-error` : undefined);
  const control_ = "";

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="raised-soft rounded-[var(--radius-card)] p-6 md:p-9"
    >
      <h3 className="font-display text-2xl font-bold">{copy.title}</h3>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="name">{copy.name}</Label>
          <Input id="name" autoComplete="name" placeholder={copy.namePlaceholder} aria-invalid={!!errors.name} aria-describedby={describedBy("name")} className={cn("mt-2", control_)} {...register("name")} />
          {fieldError("name")}
        </div>
        <div>
          <Label htmlFor="email">{copy.email}</Label>
          <Input id="email" type="email" autoComplete="email" placeholder={copy.emailPlaceholder} aria-invalid={!!errors.email} aria-describedby={describedBy("email")} className={cn("mt-2", control_)} {...register("email")} />
          {fieldError("email")}
        </div>
        <div>
          <Label htmlFor="phone">{copy.phone}</Label>
          <Input id="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder={copy.phonePlaceholder} aria-invalid={!!errors.phone} aria-describedby={describedBy("phone")} className={cn("mt-2", control_)} {...register("phone")} />
          {fieldError("phone")}
        </div>
        <div>
          <Label htmlFor="state">{copy.state}</Label>
          <Controller
            control={control}
            name="state"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="state" aria-invalid={!!errors.state} aria-describedby={describedBy("state") ?? "state-hint"} className={cn("mt-2 w-full", control_)}>
                  <SelectValue placeholder={copy.statePlaceholder} />
                </SelectTrigger>
                <SelectContent data-lenis-prevent>
                  {states.map((s) => (
                    <SelectItem key={s.code} value={s.code}>
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {fieldError("state") ?? (
            <p id="state-hint" className="mt-1.5 text-xs text-muted-foreground">
              {copy.notLicensed}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="goal">{copy.goal}</Label>
          <Controller
            control={control}
            name="goal"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="goal" aria-invalid={!!errors.goal} aria-describedby={describedBy("goal")} className={cn("mt-2 w-full", control_)}>
                  <SelectValue placeholder={copy.goalPlaceholder} />
                </SelectTrigger>
                <SelectContent data-lenis-prevent>
                  {goals.map((g) => (
                    <SelectItem key={g.value} value={g.value}>
                      {g.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {fieldError("goal")}
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="message">{copy.message}</Label>
          <Textarea id="message" rows={4} placeholder={copy.messagePlaceholder} className="mt-2" {...register("message")} />
        </div>
        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <Controller
              control={control}
              name="consent"
              render={({ field }) => (
                <Checkbox
                  id="consent"
                  checked={field.value === true}
                  onCheckedChange={(v) => field.onChange(v === true)}
                  aria-invalid={!!errors.consent}
                  aria-describedby={describedBy("consent")}
                  className="mt-0.5"
                />
              )}
            />
            <Label htmlFor="consent" className="block text-xs leading-relaxed font-normal text-muted-foreground">
              {copy.consent}{" "}
              <span>
                {copy.consentPrefix}{" "}
                <Link href="/privacy-policy" className="text-accent-text underline underline-offset-2">
                  {copy.privacy}
                </Link>{" "}
                {copy.and}{" "}
                <Link href="/terms-of-service" className="text-accent-text underline underline-offset-2">
                  {copy.terms}
                </Link>
                .
              </span>
            </Label>
          </div>
          {fieldError("consent")}
        </div>
      </div>
      <Button type="submit" variant="primary" size="lg" disabled={isSubmitting} className="mt-8 w-full sm:w-auto">
        <Send aria-hidden />
        {isSubmitting ? copy.sending : copy.submit}
      </Button>
    </form>
  );
}
