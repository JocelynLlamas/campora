import Navbar from '../components/campora/Navbar';
import HeroSection from '../components/campora/HeroSection';
import MarqueeStrip from '../components/campora/MarqueeStrip';
import FeaturedCollections from '../components/campora/FeaturedCollections';
import CategoryBrowser from '../components/campora/CategoryBrowser';
import AdventureStory from '../components/campora/AdventureStory';
import ParallaxBanner from '../components/campora/ParallaxBanner';
// import TestimonialSection from '../components/campora/TestimonialSection';
import NewsletterSection from '../components/campora/NewsletterSection';
import Footer from '../components/campora/Footer';
import { CATALOG_IMAGES } from '../lib/productData';

export default function Landing() {
    return (
        <div className="bg-basalt min-h-screen">
            <Navbar />

            <HeroSection heroImage={CATALOG_IMAGES.hero_trail} />

            {/* Marquee between Hero and Products */}
            <MarqueeStrip />

            <FeaturedCollections
                images={[CATALOG_IMAGES.jacket, CATALOG_IMAGES.boots, CATALOG_IMAGES.pack, CATALOG_IMAGES.fabric]}
            />

            <ParallaxBanner
                image={CATALOG_IMAGES.forest}
                title="INTO THE WILD"
                subtitle="2026 Spring Collection // Now Available"
            />

            <CategoryBrowser
                images={[CATALOG_IMAGES.gear, CATALOG_IMAGES.boots, CATALOG_IMAGES.camp, CATALOG_IMAGES.pack]}
            />

            <AdventureStory
                campImage={CATALOG_IMAGES.camp}
                lakeImage={CATALOG_IMAGES.lake}
            />

            <ParallaxBanner
                image={CATALOG_IMAGES.lake}
                title="BEYOND THE RIDGE"
                subtitle="Expedition Series // Field Tested"
            />

            {/* <TestimonialSection /> */}

            <NewsletterSection />

            <Footer />
        </div>
    );
}