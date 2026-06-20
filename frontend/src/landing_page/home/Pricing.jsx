import pricingLogo from "../../assets/images/pricing0.svg";
import intradayPricing from "../../assets/images/intradayTrades.svg";

export default function Pricing() {
  return (
    <div className="container mt-2 pb-4 mb-5">
      <div className="row">
        <div className="col-6">
          <h3>Unbeatable pricing</h3>
          <p className="my-4">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a href="#" style={{ textDecoration: "none" }}>
            See Pricing<i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
        <div className="col-2">
          <img src={pricingLogo} alt="pricingLogo10" width="100%" />
          <p className="text-muted text-center" style={{fontSize:".8rem"}}> Free account opening</p>
        </div>
        <div className="col-2">
          <img src={pricingLogo} alt="pricingLogo10" width="100%" />
          <p className="text-muted text-center" style={{fontSize:".8rem"}}> Free equity delivery and direct mutual funds</p>
        </div>
        <div className="col-2">
          <img src={intradayPricing} alt="pricingLogo20" width="100%" />
          <p className="text-muted text-center" style={{fontSize:".8rem"}}> Intraday and F&O</p>
        </div>
      </div>
    </div>
  );
}

//zerodha\frontend\src\assets\images\intradayTrades.svg
