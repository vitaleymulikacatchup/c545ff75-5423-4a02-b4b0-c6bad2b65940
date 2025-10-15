"use client";
import { ThemeProvider } from '@/providers/ThemeProvider';
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';

const assetMap: { id: string; url: string; alt?: string }[] = [
  { id: 'heroImage', url: 'https://images.pexels.com/photos/326501/pexels-photo-326501.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Stylish office workspace featuring dual monitors, a keyboard, notebooks, and decorative plant.' },
  { id: 'featureImage1', url: 'https://images.pexels.com/photos/257904/pexels-photo-257904.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Close-up of a professional audio and video editing software interface with waveform displays.' },
  { id: 'featureImage2', url: 'https://images.pexels.com/photos/669612/pexels-photo-669612.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Detailed charts and graphs on a document next to a laptop, representing data analysis.' },
  { id: 'featureImage3', url: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Overhead view of a diverse team in a business meeting using laptops and tablets.' },
  { id: 'contactMediaImage', url: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Two engineers in safety helmets reviewing construction plans at a worksite.' }
];

const heroImage = assetMap.find(a => a.id === 'heroImage')?.url;
const featureImage1 = assetMap.find(a => a.id === 'featureImage1')?.url;
const featureImage2 = assetMap.find(a => a.id === 'featureImage2')?.url;
const featureImage3 = assetMap.find(a => a.id === 'featureImage3')?.url;
const contactMediaImage = assetMap.find(a => a.id === 'contactMediaImage')?.url;

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal brandName="YourSaaS" buttonText="Get Started" buttonVariant="text-stagger" />
      </div>
      <div id="hero" data-section="hero" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <HeroSplit
            title="Transform Your Work with Our SaaS Solution"
            description="Discover efficiency, reliability, and seamless integration."
            imageSrc={heroImage}
            buttons={[
              { text: "Learn More", href: "about" },
              { text: "Start Today", href: "#signup" }
            ]}
            className="bg-blue-50"
            titleClassName="text-blue-900"
            descriptionClassName="text-blue-900"
          />
        </div>
      </div>
      <div id="features" data-section="features" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <FeatureCardOne
            features={[
              { title: "Powerful Analytics", description: "Get detailed insights into your operations.", imageSrc: featureImage1 },
              { title: "Seamless Integration", description: "Connect with your existing tools effortlessly.", imageSrc: featureImage2 },
              { title: "Secure and Reliable", description: "Your data is protected with our top-tier security.", imageSrc: featureImage3 }
            ]}
            className="bg-blue-50"
            cardTitleClassName="text-blue-900"
            cardDescriptionClassName="text-blue-900"
          />
        </div>
      </div>
      <div id="contact" data-section="contact" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <ContactSplit
            tag="Get in Touch"
            title="Contact Us for Custom Solutions"
            description="Our team is ready to assist you with any inquiries."
            imageSrc={contactMediaImage}
            className="bg-blue-50"
            titleClassName="text-blue-900"
            descriptionClassName="text-blue-900"
          />
        </div>
      </div>
      <div id="footer" data-section="footer" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <FooterLogoEmphasis
            columns={[
              { items: [{ label: "Features", href: "features" }, { label: "Pricing", href: "pricing" }] },
              { items: [{ label: "About", href: "about" }, { label: "Contact", href: "contact" }] }
            ]}
            logoText="YourSaaS"
            className="bg-blue-50"
            itemClassName="text-blue-900"
          />
        </div>
      </div>
    </ThemeProvider>
  );
}