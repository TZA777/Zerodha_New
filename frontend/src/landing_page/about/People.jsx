import nithinKamath from "../../assets/images/nithinKamath.jpg";

export default function People() {
  return (
    <>
      <div className="container m-5 ">
        <div className="text-center mb-5 pb-3">
          <h3>People</h3>
        </div>
        <div className="row">
          <div className="col-6 text-center">
            <img
              src={nithinKamath}
              alt="fonder img"
              width="50%"
              style={{ borderRadius: "50%" }}
            />
          </div>
          <div className="col-6">
            <p>
              Nithin bootstrapped and founded Zerodha in 2010 to overcome the
              hurdles he faced during his decade long stint as a trader. Today,
              Zerodha has changed the landscape of the Indian broking industry.
            </p>
            <p>
              He is a member of the SEBI Secondary Market Advisory Committee
              (SMAC) and the Market Data Advisory Committee (MDAC).
            </p>
            <p>Playing basketball is his zen.</p>
            <p>Connect on Homepage / TradingQnA / Twitter</p>
          </div>
        </div>
      </div>
    </>
  );
}
