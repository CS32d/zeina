import { useState } from "react";
import type { FormEvent } from "react";

export function ContactSection() {
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const recipient = import.meta.env.VITE_CONTACT_EMAIL;

    if (!recipient) {
      setNotice("خدمة التواصل بالبريد الإلكتروني غير متاحة حالياً.");
      return;
    }

    const subject = encodeURIComponent("استفسار عن تنظيم مناسبة");
    const body = encodeURIComponent(
      "مرحباً إيفنت بوكس، أرغب بالتواصل معكم لتجهيز مناسبة.\n\nبريدي الإلكتروني: " + email
    );

    window.location.href =
      `mailto:${recipient}?subject=${subject}&body=${body}`;

    setNotice("يمكنك إكمال إرسال الرسالة من تطبيق البريد الإلكتروني.");
  }

  return (
    <section
      id="contact"
      dir="rtl"
      aria-labelledby="contact-title"
      className="mb-12 w-full bg-[#F3E5D5] px-6 py-12 text-center md:py-16"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-5">

        <h2
          id="contact-title"
          className="font-display text-3xl font-bold text-primary md:text-4xl"
        >
          هل أنت مستعد لصناعة ذكرى تبقى في القلوب؟
        </h2>

        <p className="max-w-xl text-sm leading-loose text-ink-secondary md:text-base">
          اترك بريدك الإلكتروني أو رقم جوالك ليتواصل معك مستشار المناسبات لدينا
          لنصمم باقة مخصصة لذوقك.
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-xl flex-col items-stretch gap-3 sm:flex-row"
        >
          <input
            type="email"
            aria-label="البريد الإلكتروني للتواصل"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setNotice("");
            }}
            placeholder="أدخل بريدك الإلكتروني للتواصل"
            className="min-h-12 min-w-0 flex-1 rounded-pill border border-border bg-white px-5 text-sm text-ink outline-none focus:border-primary"
          />

          <button
            type="submit"
            className="min-h-12 shrink-0 rounded-pill bg-primary px-8 py-3 font-bold text-on-primary transition-colors hover:bg-primary-hover"
          >
            تواصل معنا
          </button>
        </form>

        {notice && (
          <p role="status" className="text-sm text-primary">
            {notice}
          </p>
        )}

      </div>
    </section>
  );
}
