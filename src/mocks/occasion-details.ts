import itemBackdrop from "@/assets/occasion-details/backdrop.webp";
import itemGoldArch from "@/assets/occasion-details/gold-arch.webp";
import itemBalloonRing from "@/assets/occasion-details/balloon-ring.webp";
import itemDisplayTables from "@/assets/occasion-details/display-tables.webp";
import type {
  OccasionDetails,
} from "@/features/occasion-details/types/occasion.types";

import graduation from "@/assets/home/occasion-graduation.jpg";
import birthday from "@/assets/home/occasion-birthday.jpg";
import engagement from "@/assets/home/occasion-engagement.jpg";
import baby from "@/assets/home/occasion-baby.jpg";

export const occasionDetails: OccasionDetails = {
  id: 2,
  pageTitle: "تفاصيل مناسبة خطوبة",
  name: "حكاية وردية",
  category: "حفلة خطوبة",
  description:
    "تنسيق رومانسي أنيق يجمع بين درجات الوردي والعنابي مع لمسات ذهبية.",

  images: Array.from({ length: 3 }, () => ({
    src: graduation,
    alt: "تنسيق بالونات باللونين الأسود والذهبي",
  })),

  colors: [
    { name: "أحمر", hex: "#BC0000" },
    { name: "زيتوني", hex: "#828D00" },
    { name: "وردي", hex: "#EFB9AD" },
    { name: "وردي فاتح", hex: "#EFB9AD" },
    { name: "مرجاني", hex: "#F5704A" },
    { name: "أزرق", hex: "#030BA6" },
  ],

  startingPrice: 1250,
  currency: "ر.س",
  rating: 4.9,
  reviewsCount: 128,

  features: [
    {
        "id": 1,
        "title": "كوشة العروس المعمارية الفاخرة (عرض 6 أمتار)",
        "description": "هيكل معدني مذهب ثلاثي الأبعاد مع خلفيات مخملية عاجية وبرغندية، مقعد ملكي مزدوج مبطن، 4 ثريات كريستال تشيكية متدلية، وتطريزات أزهار كثيفة متدرجة على كامل القوس."
    },
    {
        "id": 2,
        "title": "ممر الزفاف الزجاجي العاكس الفاخر (طول 12 متراً)",
        "description": "ممر مرايا عالي النقاء مضاد للخدش والانزلاق، مدعم بحواف إضاءة شريطية مخفية دافئة، وحوضين جانبيين محملين بزهور التوليب والبيوني والشموع المعطرة."
    },
    {
        "id": 3,
        "title": "تجهيز 10 طاولات ضيافة رئيسية متكاملة",
        "description": "تشمل مفارش دانتيل وكتان فاخر، سنتربيس ورد طبيعي لكل طاولة، شمعدانات كريستالية مذهبة ثلاثية الرؤوس، أطباق تقديم رويال، وأرقام طاولات زجاجية منقوشة بالليزر."
    },
    {
        "id": 4,
        "title": "زهور طبيعية هولندية طازجة مستوردة",
        "description": "تنسيقات غنية بأزهار الجوري والبيوني والأوركيد الهولندي باليت ألوان دافئة، يتم استيرادها خصيصاً وتنسيقها صبيحة يوم المناسبة للحفاظ على رونقها وأريجها."
    },
    {
        "id": 5,
        "title": "لوحة الاستقبال النيون الزجاجية (Welcome Board)",
        "description": "لوح أكريليك زجاجي فاخر محفور عليه اسما العروسين وتاريخ الليلة مع كتابة نيون دافئة وتنسيق زهور قاعدي متناسق مع كوشة القاعة."
    },
    {
        "id": 6,
        "title": "نظام إضاءة سينمائية دافئة وموزعة هندسياً",
        "description": "سبوتلايت كوشة احترافي للتصوير الفوتوغرافي والفيديو، إضاءات أرضية خافتة (Warm Ambient Light)، وأجهزة التحكم بالسطوع طوال فترة الزفاف."
    }
],

  items: [
    {
      id: 1,
      name: "الخلفيات والستاندات",
      image: itemBackdrop,
    },
    {
      id: 2,
      name: "الأقواس والهياكل",
      image: itemGoldArch,
    },
    {
      id: 3,
      name: "البالونات والورود",
      image: itemBalloonRing,
    },
    {
      id: 4,
      name: "طاولات العرض والتنسيق",
      image: itemDisplayTables,
    },
  ],

  relatedOccasions: [
    {
      id: 1,
      name: "أعياد الميلاد",
      description: "احتفالات مليئة بالبهجة",
      image: birthday,
    },
    {
      id: 2,
      name: "الخطوبة",
      description: "بداية حكاية جميلة",
      image: engagement,
    },
    {
      id: 3,
      name: "حفلات التخرج",
      description: "لحظة تستحق الاحتفال",
      image: graduation,
    },
    {
      id: 4,
      name: "استقبال المواليد",
      description: "أجمل البدايات",
      image: baby,
    },
  ],
};
