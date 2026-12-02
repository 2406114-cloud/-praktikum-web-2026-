"use client";

import * as React from "react";
import { toast } from "sonner";
import { Loader2, Mail, MapPin, Send } from "lucide-react";

import { BackgroundBeams } from "@/components/aceternity/background-beams";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profile, socials } from "@/lib/data";

type Fields = {
  name: string;
  email: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const initialValues: Fields = {
  name: "",
  email: "",
  message: "",
};

function validate(values: Fields): Errors {
  const errors: Errors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Nama minimal 2 karakter.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Masukkan alamat email yang valid.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Pesan minimal 10 karakter.";
  }

  return errors;
}

export function Contact() {
  const [values, setValues] = React.useState<Fields>(initialValues);
  const [errors, setErrors] = React.useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  function updateField(field: keyof Fields) {
    return (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    };
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      toast.error("Formulir belum lengkap", {
        description: "Periksa kembali kolom yang ditandai.",
      });
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsSubmitting(false);

    toast.success("Pesan berhasil dikirim (demo)", {
      description:
        "Form ini hanya simulasi. Gunakan email untuk kontak langsung.",
    });
    setValues(initialValues);
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-b border-border/60"
    >
      <BackgroundBeams className="opacity-60" />
      <div className="relative z-10 mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Kontak"
              title="Punya proyek yang ingin diwujudkan?"
              description="Ceritakan kebutuhan Anda — saya akan membantu merancang antarmuka yang rapi, cepat, dan mudah dikembangkan."
            />

            <div className="space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="bg-card/60 hover:border-primary/40 flex items-center gap-3 rounded-xl border border-border p-4 transition-colors"
              >
                <span className="bg-primary/10 border-primary/20 flex size-9 items-center justify-center rounded-lg border">
                  <Mail className="text-primary size-4" />
                </span>
                <span>
                  <span className="text-muted-foreground block text-xs">
                    Email
                  </span>
                  <span className="text-sm font-medium">{profile.email}</span>
                </span>
              </a>

              <div className="bg-card/60 flex items-center gap-3 rounded-xl border border-border p-4">
                <span className="bg-primary/10 border-primary/20 flex size-9 items-center justify-center rounded-lg border">
                  <MapPin className="text-primary size-4" />
                </span>
                <span>
                  <span className="text-muted-foreground block text-xs">
                    Lokasi
                  </span>
                  <span className="text-sm font-medium">{profile.location}</span>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary">
                {profile.availability}
              </Badge>
              {socials.map((social) => (
                <Button
                  key={social.label}
                  asChild
                  variant="outline"
                  size="sm"
                  className="bg-card/60"
                >
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <social.icon className="size-4" />
                    {social.label}
                  </a>
                </Button>
              ))}
            </div>
          </div>

          <Card className="bg-card/80 backdrop-blur">
            <CardHeader>
              <CardTitle>Kirim Pesan</CardTitle>
              <CardDescription>
                Isi formulir di bawah ini. Kolom bertanda wajib harus diisi.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nama</Label>
                    <Input
                      id="name"
                      name="name"
                      autoComplete="name"
                      placeholder="Nama lengkap"
                      value={values.name}
                      onChange={updateField("name")}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? "name-error" : undefined
                      }
                    />
                    {errors.name ? (
                      <p
                        id="name-error"
                        role="alert"
                        className="text-destructive text-xs"
                      >
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="nama@email.com"
                      value={values.email}
                      onChange={updateField("email")}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "email-error" : undefined
                      }
                    />
                    {errors.email ? (
                      <p
                        id="email-error"
                        role="alert"
                        className="text-destructive text-xs"
                      >
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Pesan</Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Ceritakan sedikit tentang proyek Anda..."
                    value={values.message}
                    onChange={updateField("message")}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                  />
                  {errors.message ? (
                    <p
                      id="message-error"
                      role="alert"
                      className="text-destructive text-xs"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full font-semibold"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <Send className="size-4" />
                      Kirim Pesan
                    </>
                  )}
                </Button>

                <p className="text-muted-foreground text-center text-xs">
                  Formulir ini adalah demo — data tidak dikirim ke server.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
