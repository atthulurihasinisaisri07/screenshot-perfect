import { useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Flower2,
  Heart,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Scissors,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import bridalImage from "@/assets/bridal.webp.asset.json";
import hairImage from "@/assets/hair.webp.asset.json";
import heroImage from "@/assets/hero.webp.asset.json";
import nailsImage from "@/assets/nails.webp.asset.json";
import skincareImage from "@/assets/skincare.webp.asset.json";

const salonName = "Glow & Grace Beauty Studio";
const whatsappMessage = encodeURIComponent(
  "Hi! I’d love to ask about an appointment at Glow & Grace Beauty Studio.",
);
const whatsappLink = `https://wa.me/?text=${whatsappMessage}`;
const demoAddress = "1 Blossom Lane, Sample District, Bengaluru, Karnataka 560001";
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(demoAddress)}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Glow & Grace Beauty Studio | Beauty, hair & skin" },
      {
        name: "description",
        content:
          "Discover thoughtful hair, skin and beauty care at Glow & Grace Beauty Studio. Explore services, sample prices and our first-visit offer.",
      },
      { property: "og:title", content: "Glow & Grace Beauty Studio" },
      {
        property: "og:description",
        content:
          "A little luxury for every day. Explore beauty, hair and skin services at Glow & Grace Beauty Studio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type SiteLink = {
  label: string;
  href: string;
};

const siteLinks: SiteLink[] = [
  { label: "Our story", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Kind words", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

type Service = {
  name: string;
  price: string;
  description: string;
  category: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
};

const services: Service[] = [
  {
    name: "Haircut & Styling",
    price: "₹499",
    description: "A fresh, flattering cut finished just the way you love it.",
    category: "Hair",
    image: hairImage.url,
    imageAlt: "A stylist finishing a client's glossy hair in a softly lit salon",
    icon: Scissors,
  },
  {
    name: "Hair Coloring",
    price: "₹1,499",
    description: "A little dimension, a new tone, or a whole new feeling.",
    category: "Hair",
    image: hairImage.url,
    imageAlt: "Glossy, freshly styled brunette hair in a salon mirror",
    icon: Sparkles,
  },
  {
    name: "Facial & Skin Care",
    price: "₹999",
    description: "A gentle, glow-giving moment made for your skin.",
    category: "Skin",
    image: skincareImage.url,
    imageAlt: "A relaxing facial treatment with a soft cream mask",
    icon: Flower2,
  },
  {
    name: "Bridal Makeup",
    price: "₹4,999",
    description: "A considered, radiant look for your once-in-a-lifetime day.",
    category: "Makeup",
    image: bridalImage.url,
    imageAlt: "A bride in blush-pink silk with delicate gold jewellery",
    icon: Heart,
  },
  {
    name: "Manicure & Pedicure",
    price: "₹799",
    description: "The softest finishing touch, from fingertips to toes.",
    category: "Nails",
    image: nailsImage.url,
    imageAlt: "Neat sheer-pink nails with a delicate rose-gold ring",
    icon: Sparkles,
  },
  {
    name: "Hair Spa",
    price: "₹1,199",
    description: "A deeply relaxing ritual for softer, happier-looking hair.",
    category: "Hair",
    image: hairImage.url,
    imageAlt: "Healthy, smooth brunette hair after a salon treatment",
    icon: Flower2,
  },
  {
    name: "Party Makeup",
    price: "₹1,999",
    description: "A little extra glow for every celebration on your calendar.",
    category: "Makeup",
    image: bridalImage.url,
    imageAlt: "Soft, luminous makeup and elegant styling for a special occasion",
    icon: Sparkles,
  },
  {
    name: "Waxing & Threading",
    price: "₹299",
    description: "Gentle, thoughtful grooming with care in every detail.",
    category: "Care",
    image: skincareImage.url,
    imageAlt: "Gentle beauty care in a calm, light-filled studio",
    icon: Heart,
  },
];

type GalleryImage = {
  image: string;
  alt: string;
  label: string;
  note: string;
};

const galleryImages: GalleryImage[] = [
  {
    image: heroImage.url,
    alt: "Warm, sunlit beauty studio with rose-gold framed salon mirrors",
    label: "A space to exhale",
    note: "Inside the studio",
  },
  {
    image: hairImage.url,
    alt: "A stylist gently shaping a client's long, glossy hair",
    label: "Made to feel like you",
    note: "Hair & styling",
  },
  {
    image: bridalImage.url,
    alt: "An elegant bride in soft rose-pink silk and gold jewellery",
    label: "Your once-in-a-lifetime glow",
    note: "Bridal beauty",
  },
  {
    image: skincareImage.url,
    alt: "A facial mask being brushed gently onto a relaxed client",
    label: "A softer kind of self-care",
    note: "Skin rituals",
  },
  {
    image: nailsImage.url,
    alt: "A close-up of neatly manicured sheer blush-pink nails",
    label: "Little details, lovely impact",
    note: "Nail care",
  },
];

type Review = {
  quote: string;
  name: string;
  service: string;
};

const reviews: Review[] = [
  {
    quote:
      "The loveliest little reset. I left feeling like the most polished version of myself.",
    name: "Ananya S.",
    service: "Haircut & styling · sample testimonial",
  },
  {
    quote:
      "Such a calm, thoughtful experience from the moment I walked in. I felt completely cared for.",
    name: "Meera R.",
    service: "Facial & skin care · sample testimonial",
  },
  {
    quote:
      "My bridal look felt so much like me—just a little more luminous. A beautiful memory.",
    name: "Priya K.",
    service: "Bridal makeup · sample testimonial",
  },
];

function ButtonLink({
  children,
  href,
  variant = "primary",
  external = false,
  className = "",
}: {
  children: ReactNode;
  href: string;
  variant?: "primary" | "outline" | "light";
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      className={`button button-${variant} ${className}`.trim()}
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.7} />
    </a>
  );
}

function BrandLockup({ footer = false }: { footer?: boolean }) {
  return (
    <a
      className={`brand-lockup${footer ? " brand-lockup-footer" : ""}`}
      href="#top"
      aria-label={`${salonName} — back to top`}
    >
      <span className="brand-monogram" aria-hidden="true">
        G
      </span>
      <span className="brand-copy">
        <span className="brand-name">Glow <i>&</i> Grace</span>
        <span className="brand-descriptor">BEAUTY STUDIO</span>
      </span>
    </a>
  );
}

function SiteHeader({
  menuOpen,
  onMenuToggle,
  onNavClick,
}: {
  menuOpen: boolean;
  onMenuToggle: () => void;
  onNavClick: () => void;
}) {
  return (
    <>
      <div className="announcement-bar">
        <span>A little something lovely for your first visit</span>
        <a href="#offer">
          Enjoy 20% off <ArrowRight aria-hidden="true" size={13} />
        </a>
      </div>
      <header className="site-header">
        <div className="site-header-inner">
          <BrandLockup />
          <button
            className="menu-toggle"
            type="button"
            onClick={onMenuToggle}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
          </button>
          <nav
            className={`primary-navigation${menuOpen ? " is-open" : ""}`}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            {siteLinks.map((link) => (
              <a href={link.href} key={link.href} onClick={onNavClick}>
                {link.label}
              </a>
            ))}
          </nav>
          <ButtonLink className="header-booking" href="#booking" variant="outline">
            Book a visit
          </ButtonLink>
        </div>
      </header>
    </>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <div className={`section-heading section-heading-${align}`}>
      <p className="eyebrow"><span aria-hidden="true" />{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon;

  return (
    <article className="service-card">
      <div className="service-card-image-wrap">
        <img
          className="service-card-image"
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          decoding="async"
        />
        <span className="service-category"><Icon aria-hidden="true" size={13} />{service.category}</span>
      </div>
      <div className="service-card-copy">
        <div className="service-number">0{index + 1}</div>
        <h3>{service.name}</h3>
        <p>{service.description}</p>
        <div className="service-card-footer">
          <span className="service-price">{service.price}</span>
          <a href="#booking" className="service-enquire" aria-label={`Enquire about ${service.name}`}>
            Ask us <ArrowRight aria-hidden="true" size={15} />
          </a>
        </div>
      </div>
    </article>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="review-card">
      <span className="review-mark" aria-hidden="true">“</span>
      <div className="review-stars" aria-label="5 out of 5 sample stars">★★★★★</div>
      <blockquote>{review.quote}</blockquote>
      <div className="review-attribution">
        <span className="review-avatar" aria-hidden="true">{review.name.charAt(0)}</span>
        <span>
          <strong>{review.name}</strong>
          <small>{review.service}</small>
        </span>
      </div>
      <span className="demo-review-note">Demo review · not verified</span>
    </article>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((open) => !open)}
        onNavClick={() => setMenuOpen(false)}
      />

      <main id="main-content">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-shell">
            <img
              className="hero-image"
              src={heroImage.url}
              alt="A sunlit beauty studio with rose-gold mirrors and a guest relaxing in a cream robe"
              fetchPriority="high"
              decoding="async"
            />
            <div className="hero-wash" aria-hidden="true" />
            <div className="hero-content">
              <p className="eyebrow hero-eyebrow"><span aria-hidden="true" />Your moment, beautifully yours</p>
              <h1 id="hero-title">Discover Your <em>Beauty.</em><br />Experience the Glow.</h1>
              <p className="hero-description">
                A thoughtful little escape for hair, skin and all the ways you love to feel like you.
              </p>
              <div className="hero-actions">
                <ButtonLink href="#booking">Book an appointment</ButtonLink>
                <a className="text-link" href="#services">
                  Explore services <ArrowDownRight aria-hidden="true" size={16} />
                </a>
              </div>
              <div className="hero-note">
                <Sparkles aria-hidden="true" size={16} strokeWidth={1.4} />
                <span>Thoughtful care, from first hello to final flourish</span>
              </div>
            </div>
            <div className="hero-photo-caption">
              <span className="caption-dot" aria-hidden="true" />
              A softer space to feel your best
            </div>
            <a className="hero-scroll" href="#about" aria-label="Scroll to our story">
              <span>SCROLL TO FEEL THE GLOW</span>
              <ArrowDownRight aria-hidden="true" size={17} />
            </a>
          </div>
        </section>

        <section className="intro-ribbon" aria-label="Our approach">
          <span>BEAUTY, WITH INTENTION</span><i aria-hidden="true">✳</i>
          <span>CARE, WITH HEART</span><i aria-hidden="true">✳</i>
          <span>ALWAYS A LITTLE MORE YOU</span>
        </section>

        <section className="about-section section-wrap" id="about" aria-labelledby="about-title">
          <div className="about-photo-frame">
            <img
              src={hairImage.url}
              alt="A stylist carefully finishing a guest's glossy brunette hair"
              loading="lazy"
              decoding="async"
            />
            <div className="about-photo-stamp" aria-label="Made with care">
              <span className="stamp-flower" aria-hidden="true">✳</span>
              <span>MADE<br />WITH CARE</span>
            </div>
            <div className="about-photo-caption">A little time just for you.</div>
          </div>
          <div className="about-copy">
            <SectionHeading
              eyebrow="A little about us"
              title={<>Beauty, in <em>all its forms.</em></>}
              id="about-title"
            />
            <p className="about-lede">
              Welcome to your own little corner of calm.
            </p>
            <p className="about-body">
              At Glow & Grace Beauty Studio, we believe feeling beautiful begins with feeling cared for.
              From a fresh haircut and a gentle skin ritual to the finishing touches on your wedding day,
              every visit is a chance to slow down and feel a little more like yourself.
            </p>
            <div className="about-promises">
              <span><span className="promise-check" aria-hidden="true">✳</span> Thoughtful hair care</span>
              <span><span className="promise-check" aria-hidden="true">✳</span> Gentle skin rituals</span>
              <span><span className="promise-check" aria-hidden="true">✳</span> Beauty with a personal touch</span>
            </div>
            <a className="text-link about-link" href="#services">
              Find your feel-good ritual <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
        </section>

        <section className="services-section section-wrap" id="services" aria-labelledby="services-title">
          <div className="services-heading-row">
            <SectionHeading
              eyebrow="A few ways to feel lovely"
              title={<>Find your <em>feel-good ritual.</em></>}
              description="From a quick little refresh to the full occasion-ready glow, find a moment that feels like yours."
              id="services-title"
            />
            <p className="price-note">Sample prices shown in INR</p>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <ServiceCard key={service.name} service={service} index={index} />
            ))}
          </div>
          <div className="services-footnote">
            <span>Every good visit starts with a little conversation.</span>
            <a href="#booking">Ask us what feels right <ArrowRight aria-hidden="true" size={15} /></a>
          </div>
        </section>

        <section className="offer-section" id="offer" aria-labelledby="offer-title">
          <div className="offer-frame">
            <div className="offer-photo">
              <img
                src={bridalImage.url}
                alt="A bride in soft rose-pink silk and delicate gold jewellery"
                loading="lazy"
                decoding="async"
              />
              <span className="offer-photo-label">A beautiful beginning</span>
            </div>
            <div className="offer-copy">
              <p className="eyebrow offer-eyebrow"><span aria-hidden="true" />A little welcome from us</p>
              <h2 id="offer-title">Your first visit,<br />a little more <em>lovely.</em></h2>
              <div className="offer-value"><span>20</span><span className="offer-percent">%<small>OFF</small></span></div>
              <p className="offer-description">Enjoy 20% off your first visit. Because new beginnings deserve a little extra glow.</p>
              <ButtonLink href="#booking" variant="light">Claim your first visit offer</ButtonLink>
              <small className="offer-demo-note">Welcome offer shown for demonstration purposes.</small>
            </div>
            <span className="offer-spark offer-spark-one" aria-hidden="true">✳</span>
            <span className="offer-spark offer-spark-two" aria-hidden="true">✧</span>
          </div>
        </section>

        <section className="gallery-section section-wrap" id="gallery" aria-labelledby="gallery-title">
          <div className="gallery-heading-row">
            <SectionHeading
              eyebrow="A little glimpse inside"
              title={<>The glow is in <em>the details.</em></>}
              description="A calm corner, a careful touch, and the little details that make a visit feel special."
              id="gallery-title"
            />
            <a className="text-link gallery-heading-link" href="#contact">
              Come say hello <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((item, index) => (
              <figure className={`gallery-card gallery-card-${index + 1}`} key={item.label}>
                <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
                <figcaption>
                  <span>{item.note}</span>
                  <strong>{item.label}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="reviews-section" id="reviews" aria-labelledby="reviews-title">
          <div className="reviews-inner section-wrap">
            <SectionHeading
              eyebrow="Kind words (a demo)"
              title={<>A little love, <em>from the chair.</em></>}
              description="Sample words for presentation only—these are demo testimonials, not verified customer reviews."
              align="center"
              id="reviews-title"
            />
            <div className="review-grid">
              {reviews.map((review) => <ReviewCard key={review.name} review={review} />)}
            </div>
          </div>
        </section>

        <section className="booking-section" id="booking" aria-labelledby="booking-title">
          <div className="booking-decoration" aria-hidden="true"><Flower2 size={260} strokeWidth={0.45} /></div>
          <div className="booking-inner section-wrap">
            <div className="booking-copy">
              <p className="eyebrow booking-eyebrow"><span aria-hidden="true" />Your next lovely moment</p>
              <h2 id="booking-title">Your glow moment<br />is <em>waiting.</em></h2>
              <p>
                Tell us a little about the visit you have in mind. We’ll take it from there, one lovely detail at a time.
              </p>
              <div className="booking-callout">
                <span className="booking-callout-icon"><MessageCircle aria-hidden="true" size={19} /></span>
                <span><strong>Prefer a real conversation?</strong><small>WhatsApp us to ask about appointments and availability.</small></span>
              </div>
              <ButtonLink href={whatsappLink} external>Continue on WhatsApp</ButtonLink>
              <small className="whatsapp-placeholder-note">Demo link—choose the salon chat in WhatsApp. Add the real salon number before publishing.</small>
            </div>
            <div className="booking-preview-card">
              <div className="booking-card-heading">
                <div>
                  <p className="eyebrow"><span aria-hidden="true" />A little visit preview</p>
                  <h3>Let’s make it <em>lovely.</em></h3>
                </div>
                <span className="demo-only-badge">DEMO ONLY</span>
              </div>
              <p className="booking-disabled-note">These example fields are for display only—they do not submit or save. Please use WhatsApp to ask about a visit.</p>
              <div className="booking-fields" aria-disabled="true">
                <label className="booking-field">
                  <span>Your name</span>
                  <input type="text" placeholder="Name" disabled />
                </label>
                <label className="booking-field">
                  <span>Phone number</span>
                  <input type="tel" placeholder="Phone number" disabled />
                </label>
                <label className="booking-field">
                  <span>Service</span>
                  <select defaultValue="" disabled>
                    <option value="">Choose a service</option>
                    {services.map((service) => <option key={service.name}>{service.name}</option>)}
                  </select>
                </label>
                <label className="booking-field">
                  <span>Preferred date</span>
                  <input type="date" disabled />
                </label>
                <label className="booking-field booking-field-full">
                  <span>Preferred time</span>
                  <select defaultValue="" disabled>
                    <option value="">Choose a time</option>
                    <option>Morning</option>
                    <option>Afternoon</option>
                    <option>Evening</option>
                  </select>
                </label>
              </div>
              <div className="booking-card-footer">
                <span><Clock3 aria-hidden="true" size={15} /> By appointment</span>
                <span><span className="footer-demo-dot" aria-hidden="true" /> Preview only</span>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-title">
          <div className="contact-intro">
            <SectionHeading
              eyebrow="Come on in"
              title={<>Your little corner<br />of <em>calm awaits.</em></>}
              description="We’d love to see you. All the details below are fictional placeholders for this demonstration."
              id="contact-title"
            />
            <ButtonLink href={whatsappLink} external variant="outline">Say hello on WhatsApp</ButtonLink>
          </div>
          <div className="contact-details">
            <article className="contact-detail contact-detail-address">
              <span className="contact-icon"><MapPin aria-hidden="true" size={19} /></span>
              <div>
                <h3>Find the studio</h3>
                <p>{demoAddress}</p>
                <span className="contact-placeholder-tag">Fictional demo address</span>
                <a href={mapLink} target="_blank" rel="noreferrer" className="contact-link">
                  Open map preview <ArrowUpRight aria-hidden="true" size={14} />
                </a>
              </div>
            </article>
            <article className="contact-detail">
              <span className="contact-icon"><Clock3 aria-hidden="true" size={19} /></span>
              <div>
                <h3>When we’re here</h3>
                <p>Tuesday–Sunday, 10:00 am–8:00 pm<br />Monday: Closed</p>
                <span className="contact-placeholder-tag">Sample opening hours</span>
              </div>
            </article>
            <article className="contact-detail">
              <span className="contact-icon"><MessageCircle aria-hidden="true" size={19} /></span>
              <div>
                <h3>Let’s chat</h3>
                <p>+91 00000 00000</p>
                <span className="contact-placeholder-tag">Replace with salon phone number</span>
                <a href={whatsappLink} target="_blank" rel="noreferrer" className="contact-link">
                  Start a WhatsApp chat <ArrowUpRight aria-hidden="true" size={14} />
                </a>
              </div>
            </article>
            <article className="contact-detail">
              <span className="contact-icon"><Instagram aria-hidden="true" size={19} /></span>
              <div>
                <h3>Follow the little moments</h3>
                <p>Find us on Instagram</p>
                <span className="contact-placeholder-tag">Profile link to be added</span>
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="contact-link">
                  Instagram placeholder <ArrowUpRight aria-hidden="true" size={14} />
                </a>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main section-wrap">
          <div className="footer-brand-area">
            <BrandLockup footer />
            <p>A little luxury. A lot of heart.<br />A moment that feels like you.</p>
          </div>
          <div className="footer-nav-area">
            <p className="footer-label">Take a little look around</p>
            <nav aria-label="Footer navigation">
              <a href="#about">Our story</a>
              <a href="#services">Services</a>
              <a href="#gallery">Gallery</a>
              <a href="#contact">Contact</a>
            </nav>
          </div>
          <div className="footer-cta-area">
            <p className="footer-label">A little time for you?</p>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="footer-whatsapp">
              Let’s find your moment <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          </div>
        </div>
        <div className="footer-bottom section-wrap">
          <span>© {new Date().getFullYear()} {salonName} · Fictional website demonstration</span>
          <a href="#top">Back to the beginning ↑</a>
        </div>
      </footer>

      <a className="mobile-whatsapp" href={whatsappLink} target="_blank" rel="noreferrer">
        <MessageCircle aria-hidden="true" size={17} /> Ask on WhatsApp
      </a>
    </div>
  );
}