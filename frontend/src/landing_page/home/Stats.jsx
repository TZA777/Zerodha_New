import statsImg from "../../assets/images/ecosystem.png"
import pressLogo from "../../assets/images/pressLogos.png"

export default function Stats() {
  return (
  <div className="container my-5 py-5">
    <div className="row aline-items-center">
        <div className="col-5">
            <h4 className="py-5">Trust with confidence</h4>
            <h5 className="pt-3">Customer-first always</h5>
            <p>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
            <h5 className="pt-3">No spam or gimmicks</h5>
            <p>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.</p>
            <h5 className="pt-3">The Zerodha universe</h5>
            <p>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
            <h5 className="pt-3">Do better with money</h5>
            <p>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
        </div>
        <div className="col-7 py-3 ">
            <img src={statsImg} alt="stats image" width="90%"/>
            <span className="d-flex justify-content-center mt-3" style={{fontSize: "0.9rem"}}>
                <a href="#" className="pe-5" style={{fontSize:"18px", textDecoration:"none"}}>Expore our products<i class="fa-solid fa-arrow-right"></i></a>
                <a href="#" style={{fontSize:"18px", textDecoration:"none"}}>Try Kite Demo<i class="fa-solid fa-arrow-right"></i></a>
            </span> 
        </div>
    </div>
    <div className="d-flex justify-content-center my-5">
        <img src={pressLogo} alt="press logo" />

    </div>
    
    </div>)
}   