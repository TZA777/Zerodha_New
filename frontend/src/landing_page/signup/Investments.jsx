import demoLogo from "../../assets/images/pricing0.svg"

export default function Investments() {
  return (
    <>
      <div className="container">
        <h4 className="text-center mb-5 pb-5">
          Investment options with Zerodha demat account
        </h4>
        <div className="row justify-content-center aline-items-center   ">
          <div className="col-6 container">
            <div className="row">
              <div className="col-4">
                <img src={demoLogo} alt="demoLogo"/>
              </div>
              <div className="col-6">
                <h4>Stocks</h4>
                <br />
                <p>Invest in all exchange-listed securities</p>
              </div>
            </div>
          </div>
          <div className="col-6">
                       <div className="row">
              <div className="col-4">
                <img src={demoLogo} alt="demoLogo"/>
              </div>
              <div className="col-6">
                <h4>Stocks</h4>
                <br />
                <p>Invest in all exchange-listed securities</p>
              </div>
            </div>
            {/* <h4>Mutual Funds</h4>
            <br />
            <p>Invest in commission-free direct mutual funds</p> */}
          </div>

          <div className="col-6">
                       <div className="row">
              <div className="col-4">
                <img src={demoLogo} alt="demoLogo"/>
              </div>
              <div className="col-6">
                <h4>Stocks</h4>
                <br />
                <p>Invest in all exchange-listed securities</p>
              </div>
            </div>
            {/* <h4>IPO</h4>
            <br />
            <p>Apply to the latest IPOs instantly via UPI</p> */}
          </div>
          <div className="col-6">
                       <div className="row">
              <div className="col-4">
                <img src={demoLogo} alt="demoLogo"/>
              </div>
              <div className="col-6">
                <h4>Stocks</h4>
                <br />
                <p>Invest in all exchange-listed securities</p>
              </div>
            </div>
            {/* <h4>Futures & Options</h4>
            <br />
            <p>Hedge and mitigate market risk through simplified F&O trading</p> */}
          </div>
        </div>
        {/* <button className=""></button> */}
        <div className="text-center ">
        <button type="button" className="btn btn-primary text-center  my-5 px-5"><h5>Explore investments</h5></button>
        </div>
      </div>
    </>
  );
}
