"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import { Cookie, Laptop, Sparkles, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="largeSmallSizeMediumTitles"
        background="noise"
        cardStyle="subtle-shadow"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Products",
          id: "#products",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Delightful Bites & Bytes"
      button={{
        text: "Shop Now",
        href: "#products",
      }}
      animateOnLoad={true}
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "glowing-orb",
      }}
      title="Indulge in Premium Snacks & Cutting-Edge Tech"
      description="Discover a curated collection of gourmet chips, artisanal biscuits, stylish stickers, and high-performance laptops. Elevate your everyday with quality and innovation."
      testimonials={[
        {
          name: "Alex R.",
          handle: "@TechSnacker",
          testimonial: "The best place for my snack cravings and tech upgrades!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-corporate-woman-young-lady-boss-suit-looking-confident-happy-posing-outdoors-stree_1258-119447.jpg",
          imageAlt: "Alex R.",
        },
        {
          name: "Sarah J.",
          handle: "@GadgetGourmet",
          testimonial: "Unbeatable selection and fantastic service every time. A true premium experience.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-attractive-young-woman-isolated_273609-36316.jpg",
          imageAlt: "Sarah J.",
        },
        {
          name: "Michael T.",
          handle: "@DigitalDelight",
          testimonial: "From crunchy chips to powerful laptops, Delightful Bites & Bytes has it all. Highly recommend!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/green-eyed-woman-white-t-shirt-pink-jacket-with-snow-white-smile-looks-front-posing-street_197531-17040.jpg",
          imageAlt: "Michael T.",
        },
        {
          name: "Emily C.",
          handle: "@SnackTechie",
          testimonial: "Never thought I'd find my favorite chips and a great laptop in one place!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-woman-drinking-coffee-office_1301-4956.jpg",
          imageAlt: "Beautiful young woman drinking coffee in the office.",
        },
        {
          name: "David L.",
          handle: "@GearGourmet",
          testimonial: "The quality of both the snacks and tech is top-notch. Highly impressed with every purchase.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-pretty-woman-having-idea-sitting-table-trench-coat-working-laptop_285396-2368.jpg",
          imageAlt: "Portrait of young pretty woman having an idea, sitting at table in trench coat working on laptop",
        },
      ]}
      tag="Taste the Future"
      tagIcon={Sparkles}
      tagAnimation="blur-reveal"
      buttons={[
        {
          text: "Shop Snacks",
          href: "#products",
        },
        {
          text: "Explore Tech",
          href: "#products",
        },
      ]}
      buttonAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-smiling-waitress_107420-12307.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-happy-young-businessman-looking-camera_23-2147839978.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-girl-smiling-camera_23-2148225612.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/american-african-black-beautiful-business_1303-1344.jpg",
          alt: "american african black beautiful business",
        },
      ]}
      avatarText="Trusted by thousands of happy customers"
      imageSrc="http://img.b2bpic.net/free-photo/view-modern-hot-air-fryer-with-cooked-food_23-2151737090.jpg"
      imageAlt="Assortment of premium chips, biscuits, stickers, and laptops"
      mediaAnimation="slide-up"
      marqueeItems={[
        {
          type: "text",
          text: "Gourmet Chips",
        },
        {
          type: "text-icon",
          text: "Artisanal Biscuits",
          icon: Cookie,
        },
        {
          type: "text",
          text: "Custom Stickers",
        },
        {
          type: "text-icon",
          text: "High-Performance Laptops",
          icon: Laptop,
        },
        {
          type: "text",
          text: "Exclusive Deals",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={true}
      heading={[
        {
          type: "text",
          content: "Crafting Moments of Delight ",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/blond-woman-kitchen_23-2148173186.jpg",
          alt: "A hand reaching for a gourmet biscuit",
        },
        {
          type: "text",
          content: " and Innovation",
        },
      ]}
      buttons={[
        {
          text: "Our Story",
          href: "#",
        },
        {
          text: "Meet the Team",
          href: "#",
        },
      ]}
      buttonAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "crunchy-delights",
          title: "Crunchy Delights",
          descriptions: [
            "Indulge in our exquisite selection of gourmet chips. Crafted with unique flavors and premium ingredients for the ultimate snack experience.",
            "Perfect for parties, movie nights, or a sophisticated treat.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/brown-bowl-triangle-chips-white-background-high-quality-photo_114579-75564.jpg",
          imageAlt: "Gourmet potato chips",
        },
        {
          id: "sweet-treasures",
          title: "Sweet Treasures",
          descriptions: [
            "Discover artisanal biscuits and cookies baked to perfection. A delightful accompaniment to your coffee or an elegant gift.",
            "Hand-crafted recipes using the finest ingredients for an unforgettable taste.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/variety-tasty-cookies-wooden-board_114579-23576.jpg",
          imageAlt: "Assortment of premium biscuits",
        },
        {
          id: "creative-expressions",
          title: "Creative Expressions",
          descriptions: [
            "Personalize your gear with our vibrant and durable stickers. From minimalist designs to intricate artwork, express yourself freely.",
            "High-quality vinyl, weather-resistant, and easy to apply.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/hearing-sense-telephone-collage_23-2149848102.jpg",
          imageAlt: "Collection of creative stickers",
        },
        {
          id: "power-devices",
          title: "Power Devices",
          descriptions: [
            "Equip yourself with the latest high-performance laptops. Ideal for productivity, creativity, and immersive gaming.",
            "Cutting-edge technology combined with sleek design for an unparalleled user experience.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-laptop-notebook-flowerpots-dark-background_169016-49018.jpg",
          imageAlt: "Sleek modern laptop",
        },
      ]}
      title="Explore Our Premium Collections"
      description="From savory crunch to digital prowess, our diverse categories are hand-picked for quality and enjoyment."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p-chips-1",
          name: "Truffle & Sea Salt Chips",
          price: "$7.99",
          imageSrc: "http://img.b2bpic.net/free-photo/various-chips-bowl-marble-surface_114579-56985.jpg",
          imageAlt: "Truffle and sea salt potato chips",
        },
        {
          id: "p-biscuits-1",
          name: "Artisanal Chocolate Biscuits",
          price: "$9.49",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-cookies-arrangement_23-2150684238.jpg",
          imageAlt: "Artisanal chocolate biscuits",
        },
        {
          id: "p-laptop-1",
          name: "NovaBook Pro 14\"",
          price: "$1299.00",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-laptop-with-blank-white-screen-isolated-black-background-close-up_169016-63324.jpg",
          imageAlt: "NovaBook Pro 14 inch laptop",
        },
        {
          id: "p-sticker-1",
          name: "Galaxy Dreams Sticker Pack",
          price: "$12.00",
          imageSrc: "http://img.b2bpic.net/free-photo/computer-keyboard-with-mouse-cassette-pink-background_185193-162149.jpg",
          imageAlt: "Galaxy Dreams sticker pack",
        },
        {
          id: "p-chips-2",
          name: "Spicy Chipotle Chips",
          price: "$6.99",
          imageSrc: "http://img.b2bpic.net/free-photo/potato-chips-placed-bamboo-serving_140725-8441.jpg",
          imageAlt: "Spicy chipotle potato chips",
        },
        {
          id: "p-biscuits-2",
          name: "Lemon Zest Shortbread",
          price: "$8.79",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-waffles-with-yummy-french-macarons-tea-pink-surface_140725-80979.jpg",
          imageAlt: "Lemon zest shortbread biscuits",
        },
      ]}
      title="Our Curated Product Range"
      description="Hand-picked for quality, flavor, and performance."
      buttons={[
        {
          text: "View All Snacks",
          href: "#",
        },
        {
          text: "View All Tech",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "snack-sampler",
          tag: "Snack Lover",
          tagIcon: Cookie,
          price: "$39",
          period: "per month",
          description: "A delightful monthly selection of premium chips and biscuits, tailored to your taste.",
          button: {
            text: "Subscribe Now",
            href: "#",
          },
          featuresTitle: "Includes:",
          features: [
            "3 Premium Snack Bags",
            "2 Artisanal Biscuit Packs",
            "New Flavors Monthly",
            "Free Shipping",
          ],
        },
        {
          id: "tech-bundle",
          tag: "Tech Enthusiast",
          tagIcon: Laptop,
          price: "$199",
          period: "one-time",
          description: "Get a head start with essential tech accessories and exclusive sticker collections.",
          button: {
            text: "Get the Bundle",
            href: "#",
          },
          featuresTitle: "Includes:",
          features: [
            "1 Premium Laptop Sleeve",
            "5 Exclusive Sticker Sheets",
            "USB-C Hub",
            "Priority Tech Support",
          ],
        },
        {
          id: "ultimate-combo",
          tag: "Deluxe Experience",
          tagIcon: Star,
          price: "$249",
          period: "per month",
          description: "Combine the best of both worlds: gourmet snacks and essential tech perks.",
          button: {
            text: "Go Ultimate",
            href: "#",
          },
          featuresTitle: "Includes:",
          features: [
            "All Snack Lover Benefits",
            "All Tech Enthusiast Benefits",
            "Exclusive Early Access",
            "Personalized Recommendations",
          ],
        },
      ]}
      title="Premium Packages for Every Passion"
      description="Whether you're a snack aficionado or a tech guru, we have a plan designed just for you."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "98%",
          title: "Customer Satisfaction",
          description: "Our customers consistently rate us highly for product quality and service excellence.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-confident-curlyhaired-chubby-sister-asking-sibling-relax-count-deal-done-show-okay-ok-no-problem-gesture-smiling-assertive-assure-friend-everything-excellent-grinning-satisfied_176420-50545.jpg",
          imageAlt: "Smiling happy customer",
        },
        {
          id: "m2",
          value: "1000+",
          title: "Unique Products",
          description: "A continuously expanding catalog of gourmet snacks, custom stickers, and advanced electronics.",
          imageSrc: "http://img.b2bpic.net/free-photo/soft-cakes-wooden-cutting-board-cut-oranges-with-leaves-biscuits-fork-knife_140725-86375.jpg",
          imageAlt: "Diverse product collection",
        },
        {
          id: "m3",
          value: "1 Million+",
          title: "Orders Delivered",
          description: "Trusted by a global community for fast, reliable, and secure product delivery worldwide.",
          imageSrc: "http://img.b2bpic.net/free-photo/arrangement-with-boxes-truck_23-2148790077.jpg",
          imageAlt: "Fast delivery truck",
        },
      ]}
      title="Our Commitment to Excellence"
      description="We're driven by passion for quality and dedication to customer delight."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="depth-3d"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      carouselMode="buttons"
      testimonials={[
        {
          id: "t1",
          name: "Olivia Martinez",
          role: "Content Creator",
          company: "Creative Hub",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-holding-shop-bags-white-wall_114579-49116.jpg",
          imageAlt: "Olivia Martinez smiling with a snack",
        },
        {
          id: "t2",
          name: "Daniel Kim",
          role: "Software Engineer",
          company: "Innovate Solutions",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-sitting-red-desk-working-laptop-bright-orange-room_24972-2916.jpg",
          imageAlt: "Daniel Kim working on a laptop",
        },
        {
          id: "t3",
          name: "Sophia Lee",
          role: "Graphic Designer",
          company: "Pixel Perfect Studio",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-girl-typing-home_23-2149014076.jpg",
          imageAlt: "Sophia Lee applying stickers to a laptop",
        },
        {
          id: "t4",
          name: "Ethan White",
          role: "Marketing Manager",
          company: "Brand Boosters",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pleased-african-american-man-video-calling-open-air-man-suit-with-beard-holding-mobile-phone-sitting-terrace-rooftops-drinking-coffee-communication-technology-concept_74855-25574.jpg",
          imageAlt: "Ethan White enjoying snacks during a meeting",
        },
        {
          id: "t5",
          name: "Ava Garcia",
          role: "Student",
          company: "University of Tech",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-young-woman-designer-planning-renovation-modern-apartment_273609-37021.jpg",
          imageAlt: "Ava Garcia excited after unboxing a laptop",
        },
      ]}
      title="Hear From Our Happy Customers"
      description="Our community loves the quality and variety we bring to their daily lives."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq-1",
          title: "What types of chips and biscuits do you offer?",
          content: "We offer a wide range of gourmet chips with unique flavors and artisanal biscuits, including shortbreads, chocolate chip, and specialty cookies. Our selection is curated to bring you premium quality and exquisite taste.",
        },
        {
          id: "faq-2",
          title: "Can I customize stickers for my laptop?",
          content: "Absolutely! We provide a diverse collection of high-quality, durable stickers designed to personalize your laptops and other devices. While we don't offer custom design services currently, our selection caters to various styles and preferences.",
        },
        {
          id: "faq-3",
          title: "What brands of laptops do you carry?",
          content: "We partner with leading manufacturers to offer a selection of high-performance laptops. Our inventory is regularly updated with the latest models known for their innovation, reliability, and powerful features. Please check our product page for current brands.",
        },
        {
          id: "faq-4",
          title: "What is your shipping policy?",
          content: "We offer fast and reliable shipping both domestically and internationally. Shipping costs and delivery times vary based on your location and the chosen shipping method. You can find detailed information on our shipping policy page.",
        },
        {
          id: "faq-5",
          title: "Do you offer gift packaging?",
          content: "Yes, we offer premium gift packaging options for a small additional fee. You can select this option during checkout to make your purchase extra special for friends, family, or colleagues.",
        },
      ]}
      title="Your Questions, Answered"
      description="Find quick answers to the most common inquiries about our products and services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "downward-rays-static-grid",
      }}
      text="Ready to elevate your snack game or upgrade your tech? Get in touch!"
      buttons={[
        {
          text: "Contact Us",
          href: "mailto:info@delightfulbitesbytes.com",
        },
        {
          text: "Support Center",
          href: "#faq",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      videoSrc="http://img.b2bpic.net/free-photo/top-view-cucumber-slices-topped-with-creamy-side-dish_140725-8868.jpg?_wi=1"
      videoAriaLabel="Assortment of chips, biscuits, stickers, and laptops rotating"
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=fvzbtn"
      logoAlt="Delightful Bites & Bytes logo"
      logoText="Delightful Bites & Bytes"
      columns={[
        {
          title: "Shop",
          items: [
            {
              label: "Chips",
              href: "#products",
            },
            {
              label: "Biscuits",
              href: "#products",
            },
            {
              label: "Stickers",
              href: "#products",
            },
            {
              label: "Laptops",
              href: "#products",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Story",
              href: "#about",
            },
            {
              label: "Blog",
              href: "#",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "Shipping & Returns",
              href: "#",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Delightful Bites & Bytes. All rights reserved."
      imageSrc="http://img.b2bpic.net/free-photo/top-view-cucumber-slices-topped-with-creamy-side-dish_140725-8868.jpg?_wi=2"
      imageAlt="cinematic slow motion chips and biscuits falling"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
