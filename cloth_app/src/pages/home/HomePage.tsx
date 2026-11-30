import Brands from "@/components/Brands";
import Deals from "@/components/Deals";
import FeaturedProduct from "@/components/FeaturedProduct";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Instagram from "@/components/Instagram";
import NewArrivals from "@/components/NewArrivals";
import Newsletter from "@/components/Newsletter";
import Testimonial from "@/components/Testimonial";

const HomePage = () => {
    return (
        <>
            <Hero />
            <Brands />
            <Deals />
            <NewArrivals />
            <FeaturedProduct />
            <Features />
            <Instagram />
            <Testimonial />
            <Newsletter />
        </>
    )
}

export default HomePage;