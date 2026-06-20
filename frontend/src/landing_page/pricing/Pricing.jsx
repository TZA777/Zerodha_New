import NavBar from "../NavBar.jsx"
import HeroSection from "./HeroSection.jsx"
import DetailedCharges from "./DetailedCharges.jsx"
import AddOn from "./AddOn.jsx"
import AMC from "./AMC.jsx"
import Tabs from "./Tabs.jsx"
import Footer from "../Footer.jsx"
import Charges from "./Charges.jsx"

export default function Pricing(){
    return <>
    <NavBar />
    <HeroSection />
    <Tabs />
    <Charges />
    <AMC />
    <AddOn />
    <DetailedCharges />
    
    
    <Footer/>
    {/* <h1>Pricing</h1>
        s1: navbar + charges
    s2: Equity, Currency, Commodity Table
    s3: Account Opening charges
    s4: Demat AMC
    s5: Add-on charges
    s6: Detailed charges
    s7: Footer */}
    </> 
}