import { Layout } from "./components/Layout";
import { AbooutUs } from "./components/sections/AboutUs";
import { Brands } from "./components/sections/Brands";
import { CTA } from "./components/sections/CallToAction";
import { Hero } from "./components/sections/Hero";
import { Pricing } from "./components/sections/Pricing";
import { Services } from "./components/sections/Services";

function App() {
return <Layout title="ElevateAI">
    <Hero/>
    <Brands/>
    <Services/>
    <AbooutUs/>
    <Pricing/>
    <CTA/>

</Layout>;
    
}

export default App
