import image from "../../assets/images/acop-benefits.svg";

export default function Benfits() {
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-6 d-flex flex-column justify-content-center aline-items-center">
            <img src={image} alt="benfits imag" width="80%" />
            <br />
            <br />
            <h4>Benefits of opening a Zerodha demat account</h4>
          </div>
          <div className="col-6 my-3 py-3">
            <div className="py-2">
              <h5 className="py-3">Unbeatable pricing</h5>
              <h6 className="text-muted">
                Zero charges for equity & mutual fund investments. Flat ₹20 fees
                for intraday and F&O trades.
              </h6>

              <h5 className="py-3">Best investing experience</h5>
              <h6 className="text-muted">
               Simple and intuitive trading platform with an easy-to-understand user interface.
              </h6>

              <h5 className="py-3">No spam or gimmicks</h5>
              <h6 className="text-muted">
            Committed to transparency — no gimmicks, spam, "gamification", or intrusive push notifications.</h6>

              <h5 className="py-3">The Zerodha universe</h5>
              <h6 className="text-muted">
              More than just an app — gain free access to the entire ecosystem of our partner products.
              </h6>
            </div>
          </div>

          
        </div>
      </div>
    </>
  );
}
