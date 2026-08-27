export const site = {
  name: "Tariro Children's Trust",
  shortName: "Tariro",
  tagline: "Hope for every child in Zimbabwe.",
  description:
    "Tariro Children's Trust supports vulnerable children across Zimbabwe with healthcare, nutrition, education, and family care — so every child gets the chance to grow up well.",
  email: "hello@tarirochildrenstrust.org",
  phone: "+263 4 700 000",
  address: "14 Josiah Chinamano Ave, Harare, Zimbabwe",
  socials: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    twitter: "https://x.com",
  },
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export type Program = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  stat: { value: string; label: string };
};

export const programs: Program[] = [
  {
    slug: "health",
    title: "Health & Clinical Support",
    summary:
      "Immunizations, checkups, and medicine so preventable illness never becomes a life-or-death emergency.",
    description:
      "We work alongside local clinics and health workers to bring vaccinations, basic medicines, and regular checkups to children who would otherwise go without. For families living far from a hospital, we help cover transport for urgent referrals and coordinate follow-up care so no child falls through the cracks.",
    image: "/images/program-clinical.webp",
    stat: { value: "1,900+", label: "clinical visits supported in 2025" },
  },
  {
    slug: "nutrition",
    title: "Nutrition Support",
    summary: "Regular meals and food hampers that keep growing bodies and minds fed.",
    description:
      "Malnutrition quietly undermines everything else we try to do for a child — school attendance, immune systems, growth. Our nutrition program delivers monthly food hampers to registered families and runs feeding support at partner schools, prioritizing households caring for orphans and children with chronic illness.",
    image: "/images/program-nutrition.webp",
    stat: { value: "640+", label: "food hampers delivered in 2025" },
  },
  {
    slug: "education",
    title: "Education Support",
    summary: "School fees, supplies, and safe classrooms that keep kids learning.",
    description:
      "We cover school fees and uniforms for children whose families can't manage them alone, and we partner with rural schools to repair classrooms, supply books, and support teachers. A child who stays in school has a real shot at breaking the cycle of poverty in their family.",
    image: "/images/program-education.webp",
    stat: { value: "310+", label: "children kept in school in 2025" },
  },
  {
    slug: "family-care",
    title: "Family & Psychosocial Care",
    summary: "Counseling and caregiver support for families carrying heavy loads.",
    description:
      "Illness, loss, and poverty take a toll on the whole family, not just the child. Our social workers provide home visits, grief and trauma counseling, and support groups for caregivers — especially grandmothers raising grandchildren and child-headed households — so no one has to carry it alone.",
    image: "/images/program-family.webp",
    stat: { value: "500+", label: "caregiver support sessions in 2025" },
  },
  {
    slug: "community",
    title: "Community Outreach",
    summary: "Clean water, safe play, and everyday resources that a whole community shares.",
    description:
      "Some needs are bigger than one household — a working borehole, a safe place to play, basic sanitation. We partner with community leaders on small infrastructure projects and run outreach days that bring health screening, hygiene education, and play together in one place.",
    image: "/images/program-community.webp",
    stat: { value: "12", label: "communities reached in 2025" },
  },
];

export const impactStats = [
  { value: "1,240+", label: "Children supported" },
  { value: "640+", label: "Food hampers delivered" },
  { value: "310+", label: "Children kept in school" },
  { value: "12", label: "Communities reached" },
];

export const galleryImages = [
  { src: "/images/gallery-1.webp", alt: "Two children playing together, laughing" },
  { src: "/images/gallery-2.webp", alt: "Children playing football at a neighborhood crossroad" },
  { src: "/images/gallery-3.webp", alt: "Children helping clean their school yard" },
  { src: "/images/gallery-4.webp", alt: "A boy washing his hands at an outdoor tap" },
  { src: "/images/gallery-5.webp", alt: "A school choir singing together" },
  { src: "/images/gallery-6.webp", alt: "A street in Harare, Zimbabwe" },
  { src: "/images/hero-classroom.webp", alt: "A pupil writing on the blackboard in a renovated classroom" },
  { src: "/images/program-community.webp", alt: "A group of children posing together outdoors" },
  { src: "/images/about-team.webp", alt: "Children gathered together for a group photo" },
];
