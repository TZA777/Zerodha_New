import NavBar from "../NavBar"
import HeroImg from "./HeroImg"
import Signup from "../Signup"
import Stats from "./Stats"
import Pricing from "./Pricing"
import Edu from "./Edu"
import Footer from "../Footer"

export default function Home() {
  return <>
  {/* <h1>Home</h1>;
  <p>
    navBar
    heroImg
    SignUp
    Stats
    Pricing
    Education
    SignUp
    Footer
</p> */}
<NavBar />
<HeroImg />
<Signup />
<Stats />
<Pricing />
<Edu />
<Signup />
<Footer/>
  </>
}
