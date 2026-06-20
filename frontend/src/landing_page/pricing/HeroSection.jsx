import zeroImg from "../../assets/images/pricing0.svg";
import twentyImg from "../../assets/images/intradayTrades.svg";

export default function HeroSection() {
  return (
    <>
      <div className="my-5  container text-center text-muted ">
        <h2>Charges</h2>
        <br />
        <h5>List of all charges and taxes</h5>
        <div className="my-5 p-5">
          <div className="d-flex justify-content-center  row">
            <div className="col p-4">
              <img src={zeroImg} alt="pricingLogo" width="100%" />
              <h4>Free equity delivery</h4>
              <br />
              <p>
                All equity delivery investments (NSE, BSE), are absolutely free
                — ₹ 0 brokerage.
              </p>
            </div>
            <div className="col p-4">
              <img src={twentyImg} alt="pricingLogo" width="100%" />
              <h4>Intraday and F&O trades</h4>
              <br />
              <p>
                Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
                intraday trades across equity, currency, and commodity trades.
                Flat ₹20 on all option trades.
              </p>
            </div>
            <div className="col p-4">
              <img src={zeroImg} alt="pricingLogo" width="100%" />
              <h4>Free direct MF</h4>
              <p>
                All direct mutual fund investments are absolutely free — ₹ 0
                commissions & DP charges.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
