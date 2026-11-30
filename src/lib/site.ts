/**
 * Real studio facts, copied verbatim from the live legacy site
 * (contact.html / index.html / about.html). Do not replace these with
 * placeholder data — an earlier Next draft invented a Los Angeles
 * address and phone number that were never the studio's.
 */
export const STUDIO = {
  name: "Beyond the Canvas Art Studio",
  artist: "Farnaz Amin",
  addressLines: ["25031 Westheimer Pkwy Ste 920", "Katy, TX 77494"],
  addressShort: "25031 Westheimer Pkwy Ste 920, Katy, TX 77494",
  phoneDisplay: "+1 (832) 287-4323",
  phoneHref: "tel:+18322874323",
  email: "Info@farnazartstudio.com",
  emailHref: "mailto:Info@farnazartstudio.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=25031+Westheimer+Pkwy+Ste+920+Katy+TX+77494",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3464.1331454260744!2d-95.79674142283804!3d29.744859575075896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864121c24c2a2fcf%3A0x1e35f79d7cc547ff!2sBeyond%20The%20Canvas%20Art%20studio%20%26%20Gallery!5e0!3m2!1sen!2sus!4v1782492391087!5m2!1sen!2sus",
  reviewUrl: "https://g.page/r/Cf9HxXyd9zUeEAE/review",
  hours: [
    { days: "Monday – Friday", time: "10 AM – 2 PM, 4 – 8 PM" },
    { days: "Saturday", time: "10:00 AM – 4:00 PM" },
    { days: "Sunday", time: "Closed" },
    { days: "Public Holidays", time: "Closed" },
  ],
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/farnazartstudio", icon: "tabler:brand-instagram" },
    { label: "TikTok", href: "https://www.tiktok.com/@farnazart_studio", icon: "tabler:brand-tiktok" },
    { label: "YouTube", href: "https://www.youtube.com/@farnazartstudio", icon: "tabler:brand-youtube" },
  ],
} as const;

/** EmailJS wiring copied from the legacy contact.html form. */
export const EMAILJS = {
  publicKey: "gilnu2Kn8Z2iWJGqN",
  serviceId: "service_jy22rsc",
  templateId: "template_15ex3jn",
} as const;

export interface Testimonial {
  quote: string;
  name: string;
  context: string;
}

/** Real Google reviews shown on the legacy homepage (full text from its review modals). */
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Beyond the Canvas Art Studio is a wonderful place. My daughter has had a fantastic experience there. She has learned so much in such a short time. The owner and teacher, Ms. Farnaz, is very talented and experienced. Her teaching style is clear, patient, and encouraging, which has made my daughter love art and enjoy it immensely. The studio is filled with beautiful artwork, and the environment feels peaceful. She is kind, patient, generous, and humble, and cares for her students. Her studio is such a cozy and welcoming place. I highly recommend it!",
    name: "Mitra Moe",
    context: "Parent of a student",
  },
  {
    quote:
      "My children really enjoy attending this art studio. The teacher is very kind, patient, and truly talented at teaching. She makes the classes fun and helps each child independently. We have seen real improvement in their skills, and they always look forward to coming each week. I highly recommend this studio to any family looking for a positive and inspiring art class experience.",
    name: "Hoorinaz Mohtashami",
    context: "Parent of students",
  },
  {
    quote:
      "I had such a wonderful experience at the resin class! The studio is brand new, very clean, and has a really welcoming atmosphere. Farnaz joon was incredibly patient and friendly, and she explained everything clearly step by step, which made it easy to follow even as a beginner. I truly enjoyed the whole experience and learned a lot.",
    name: "Khatereh MoazemiGoudarzi",
    context: "Resin class student",
  },
  {
    quote:
      "Amazing experience! We held our company paint and sip here and had a blast painting. The service was great and we all felt extremely welcomed. Thank you guys for a wonderful paint day!",
    name: "Kiani Komeizi",
    context: "Company paint & sip guest",
  },
  {
    quote:
      "Highly talented and professional artist with a warm, friendly atmosphere. My 11-year-old daughter loves attending and has had a wonderful experience. I highly recommend them.",
    name: "Mahta Vishkai",
    context: "Parent of a student",
  },
  {
    quote:
      "I have been looking for a good environment for my daughter to learn oil painting and I have been searching and trying different classes, but this place was the best. Professional and creative teacher and an excellent environment. I can't ask for more than that.",
    name: "Leila “Moradi” Akhlaghi",
    context: "Parent of a student",
  },
];

/** "Katy Art Class Booking FAQ" from the legacy contact page (verbatim,
    with one obvious typo fixed: "wheelchiar" → "wheelchair"). */
export const CONTACT_FAQS = [
  {
    q: "Do I need any prior experience?",
    a: "Absolutely not. Most of our classes are designed for all ages, and are open to all skill levels unless otherwise stated. Our instructors are experienced at teaching from scratch, and you'll be in good company.",
  },
  {
    q: "What do I need to bring?",
    a: "You can bring your own supplies or have us provide them for you. You may want to wear old clothes, especially for painting sessions.",
  },
  {
    q: "Can I gift a class?",
    a: "Yes! We sell gift vouchers in any denomination — perfect for birthdays, anniversaries, or a thoughtful treat. Shoot us a text for details.",
  },
  {
    q: "What's your cancellation policy?",
    a: "We ask for at least 48 hour notice to cancel a booked session. Make up sessions may be done in the same billing month or they will be expired.",
  },
  {
    q: "Can I take my finished work home?",
    a: "Yes — your work is yours. Paintings can usually be taken home on the day. Oil paintings usually require time to dry, which takes 2–3 days; we'll notify you when your piece is ready for collection.",
  },
  {
    q: "Do you offer kids' classes?",
    a: "We do! We offer classes for kids all ages.",
  },
  {
    q: "Is the studio wheelchair accessible?",
    a: "Yes. Our studio has a wheelchair ramp. If needed please let us know in advance so we can make any additional arrangements.",
  },
  {
    q: "How do I book a private event?",
    a: 'Contact us or use the form above and type "Private Event / Party" or "Corporate Team Building". We\'ll follow up to discuss your group size, preferred date, activity, and any special requirements.',
  },
];

/** "Quick Answers" FAQ from the legacy homepage. */
export const HOME_FAQS = [
  {
    q: "Where is the best place for beginners to learn oil painting in Katy, TX?",
    a: "Beyond the Canvas Art Studio in Katy, TX is beginner-friendly and led by Farnaz Amin, an experienced instructor with 25+ years of teaching. Classes focus on core oil painting skills like color mixing, brushwork, and composition.",
  },
  {
    q: "Do I need to commit to a long contract for painting lessons in Katy?",
    a: "No. Beyond the Canvas offers flexible scheduling with once- or twice-weekly sessions and per-session booking options, so students can train consistently without rigid long-term commitments.",
  },
  {
    q: "What mediums can I learn at this Katy art studio?",
    a: "Students can train in oil painting, sketching, acrylic, watercolor, resin art, mixed media, and Dot Mandala. The studio also offers summer camps, private lessons, and group creative events.",
  },
  {
    q: "Can families book private art events in Katy, TX?",
    a: "Yes. Beyond the Canvas hosts private birthday parties, team-building events, and custom group sessions with guided instruction, supplies support, and project options tailored to your group.",
  },
];
