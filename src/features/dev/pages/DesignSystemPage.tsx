import { CategoryCard, PackageCard, Navbar, Footer } from "@/components/common";
import heroImage from "@/assets/hero.png";

import { useState } from "react";
import {
  Button,
  IconButton,
  Input,
  SearchInput,
  FilterChip,
  SelectField,
  Checkbox,
  Radio,
  Textarea,
  Pagination,
  Accordion,
  NumberStepper,
  Alert,
} from "@/components/ui";

import calendarIcon from "@/assets/icons/calendar.svg";

export default function DesignSystemPage() {
  const [clicks, setClicks] = useState(0);
  const [filter, setFilter] = useState("all");
  const [eventType, setEventType] = useState("");
  const [page, setPage] = useState(3);
  const [pay, setPay] = useState("card");
  const [qty, setQty] = useState(1);

  const options = [
    { value: "birthday", label: "أعياد الميلاد" },
    { value: "engagement", label: "الخطوبة" },
    { value: "wedding", label: "الزفاف" },
  ];

  return (
    <main className="min-h-dvh bg-page px-5 py-12">
      <div className="mx-auto max-w-6xl space-y-12">
        <header className="space-y-3 border-b border-border pb-8">
          <p className="text-caption text-ink-muted">
            EVENT BOX / DESIGN SYSTEM / V0.1
          </p>

          <h1 className="text-heading-1 text-heading">
            نظام التصميم
          </h1>

          <p className="text-body text-ink-secondary">
            مكتبة المكونات المشتركة للموقع
          </p>
        </header>

        <section className="space-y-6 rounded-panel border border-border bg-surface p-6">
          <h2 className="text-heading-3 text-heading">
            الأزرار - Buttons
          </h2>

          <div className="flex flex-wrap gap-4">
            <Button onClick={() => setClicks((n) => n + 1)}>
              احجز الآن
            </Button>

            <Button variant="secondary">
              اكتشف المزيد
            </Button>

            <Button disabled>غير متاح</Button>

            <Button loading>جاري التحميل</Button>
          </div>

          <div className="max-w-sm">
            <Button fullWidth>تأكيد الحجز</Button>
          </div>

          <p className="text-caption text-ink-secondary">
            عدد الضغطات على الزر الأساسي: {clicks}
          </p>
        </section>

        <section className="space-y-6 rounded-panel border border-border bg-surface p-6">
          <h2 className="text-heading-3 text-heading">
            الأزرار الدائرية - Icon Buttons
          </h2>

          <div className="flex flex-wrap gap-4">
            <IconButton label="التالي" />
            <IconButton label="السابق" direction="left" />
            <IconButton label="غير متاح" disabled />
          </div>
        </section>

        <section className="space-y-6 rounded-panel border border-border bg-surface p-6">
          <h2 className="text-heading-3 text-heading">
            حقول الإدخال - Inputs
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <Input
              label="الاسم الكامل"
              placeholder="أدخل اسمك"
              required
            />

            <Input
              label="تاريخ المناسبة"
              placeholder="اختر تاريخ المناسبة"
              startIcon={<img src={calendarIcon} alt="" />}
              endIcon={<img src={calendarIcon} alt="" />}
            />

            <Input
              label="البريد الإلكتروني"
              type="email"
              defaultValue="example"
              error="البريد الإلكتروني غير صالح"
              dir="ltr"
            />

            <Input
              label="رقم الهاتف"
              placeholder="رقم الهاتف"
              disabled
            />
          </div>
        </section>

        <section className="space-y-6 rounded-panel border border-border bg-surface p-6">
          <h2 className="text-heading-3 text-heading">
            البحث - Search
          </h2>

          <SearchInput />
        </section>

        <section className="space-y-6 rounded-panel border border-border bg-surface p-6">
          <h2 className="text-heading-3 text-heading">
            الفلاتر - Filters
          </h2>

          <div className="flex flex-wrap gap-3">
            {[
              { value: "all", label: "الكل" },
              ...options,
            ].map((item) => (
              <FilterChip
                key={item.value}
                selected={filter === item.value}
                onClick={() => setFilter(item.value)}
              >
                {item.label}
              </FilterChip>
            ))}
          </div>
        </section>

        <section className="space-y-6 rounded-panel border border-border bg-surface p-6 pb-40">
          <h2 className="text-heading-3 text-heading">
            القوائم - Select Fields
          </h2>

          <SelectField
            label="نوع المناسبة"
            placeholder="نوع المناسبة"
            options={options}
            value={eventType}
            onChange={setEventType}
          />
        </section>

        <section className="space-y-6 rounded-panel border border-border bg-surface p-6">
          <h2 className="text-heading-3 text-heading">
            الأكورديون والعداد والتنبيهات - Accordion / Number / Alert
          </h2>

          <div className="max-w-md">
            <Accordion title="نوع المناسبة" defaultOpen>
              <ul className="flex flex-col gap-1">
                <li>
                  <button
                    type="button"
                    className="w-full rounded-lg bg-primary px-4 py-2 text-start text-body font-bold text-on-primary"
                  >
                    أعياد الميلاد
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="w-full rounded-lg px-4 py-2 text-start text-body text-ink transition-colors hover:bg-secondary/40"
                  >
                    الخطوبة
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="w-full rounded-lg px-4 py-2 text-start text-body text-ink transition-colors hover:bg-secondary/40"
                  >
                    الزفاف
                  </button>
                </li>
              </ul>
            </Accordion>
          </div>

          <NumberStepper value={qty} onChange={setQty} />

          <div className="grid gap-4 md:grid-cols-2">
            <Alert variant="success" title="تم الحجز">
              تم استلام طلبك بنجاح.
            </Alert>
            <Alert variant="warning" title="تنبيه">
              التاريخ المختار متبقي فيه أماكن قليلة.
            </Alert>
            <Alert variant="error" title="خطأ">
              تعذر إتمام العملية، حاول مرة أخرى.
            </Alert>
            <Alert variant="info" title="معلومة">
              بيانات التوفر تجريبية.
            </Alert>
          </div>
        </section>

        <section className="space-y-6 rounded-panel border border-border bg-surface p-6">
          <h2 className="text-heading-3 text-heading">
            الاختيار والترقيم - Checkbox / Radio / Textarea / Pagination
          </h2>

          <div className="flex flex-wrap items-center gap-8">
            <Checkbox label="موافق على الشروط" />
            <Checkbox label="محدد" defaultChecked />
            <Checkbox label="معطل" disabled />
            <Radio name="pay" label="بطاقة" checked={pay === "card"} onChange={() => setPay("card")} />
            <Radio name="pay" label="نقداً" checked={pay === "cash"} onChange={() => setPay("cash")} />
          </div>

          <Textarea label="ملاحظات" placeholder="اكتب ملاحظاتك" />

          <Pagination page={page} pageCount={9} onPageChange={setPage} />
        </section>

        <section className="space-y-6 rounded-panel border border-border bg-surface p-6">
          <h2 className="text-heading-3 text-heading">
            الألوان - Color Palette
          </h2>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              ["Primary", "bg-primary"],
              ["Secondary", "bg-secondary"],
              ["Accent", "bg-accent"],
              ["Page", "bg-page"],
              ["Section", "bg-section"],
              ["Plum", "bg-plum"],
              ["Success", "bg-success"],
              ["Error", "bg-error"],
            ].map(([name, color]) => (
              <div key={name} className="space-y-2">
                <div className={`h-20 rounded-card border border-border ${color}`} />
                <p dir="ltr" className="text-center text-caption">{name}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6 rounded-panel border border-border bg-surface p-6">
          <h2 className="text-heading-3 text-heading">
            الخطوط - Typography
          </h2>

          <p className="text-hero text-heading">عنوان رئيسي</p>
          <p className="text-heading-1 text-heading">Heading 1</p>
          <p className="text-heading-2 text-heading">Heading 2</p>
          <p className="text-heading-3 text-heading">Heading 3</p>
          <p className="text-heading-4 text-heading">Heading 4</p>
          <p className="text-body">نص أساسي باستخدام خط Cairo</p>
          <p className="text-caption text-ink-muted">نص مساعد</p>
        </section>

        <section className="space-y-6 rounded-panel border border-border bg-surface p-6">
          <h2 className="text-heading-3 text-heading">
            البطاقات - Cards
          </h2>

          <div className="grid max-w-2xl gap-6 sm:grid-cols-2">
            <CategoryCard
              title="أعياد الميلاد"
              description="احتفالات مليئة بالبهجة"
              image={heroImage}
              to="/event-types"
            />

            <PackageCard
              title="باقة الاحتفال الكلاسيكية"
              description="نجهز مناسبتك بأجمل التفاصيل"
              image={heroImage}
              priceLabel="سعر تجريبي"
              badge="مميزة"
              to="/event-types"
            />
          </div>
        </section>

        <section className="space-y-6 rounded-panel border border-border bg-surface p-6">
          <h2 className="text-heading-3 text-heading">
            التنقل - Navbar
          </h2>

          <Navbar
            links={[
              { label: "الرئيسية", to: "/" },
              { label: "المناسبات", to: "/event-types" },
              { label: "الباقات", to: "/packages" },
              { label: "منتجاتنا", to: "/products" },
            ]}
            cart={{ label: "السلة", to: "/booking", count: 8 }}
          />
        </section>

        <section className="space-y-6 rounded-panel border border-border bg-surface p-6">
          <h2 className="text-heading-3 text-heading">
            التذييل - Footer
          </h2>

          <Footer links={[
            { label: "الرئيسية", to: "/" },
            { label: "المناسبات", to: "/event-types" },
            { label: "الحجز", to: "/booking" },
          ]} />
        </section>
      </div>
    </main>
  );
}
