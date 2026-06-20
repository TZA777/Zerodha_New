import sensibullLogo from "../../assets/images/sensibullLogo.svg";
import dittoLogo from "../../assets/images/dittoLogo.png"
import zerodhaFundHouse from "../../assets/images/zerodhaFundhouse.png"
import streakLogo from "../../assets/images/streakLogo.png"
import smallcaseLogo from "../../assets/images/smallcaseLogo.png"

export default function ZerodhaUniverse() {
  return (
    <>
      <div className="container text-center">
        <h4 className="text-muted">
          Want to know more about our technology stack? Check out the
          Zerodha.tech blog.
        </h4>
        <br/>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
        <br/>
        <div className="row d-flex align-items-center justify-content-center">
          <div className="col-3 m-3">
            <img src={zerodhaFundHouse} alt="logo" width="60%"/>
            <br/>
            <br/>
            <p>
              Our asset management venture that is creating simple and
              transparent index funds to help you save for your goals.
            </p>
          </div>
          <div className="col-3 m-3">
            <img src={sensibullLogo} alt="logo"width="80%" />
            <br/>
            <br/>
            <p>
              Options trading platform that lets you create strategies, analyze
              positions, and examine data points like open interest, FII/DII,
              and more.
            </p>
          </div>
          <div className="col-3 m-3">
            <img src={sensibullLogo} alt="logo" width="80%"/>
            <br/>
            <br/>
            <p>
              Investment research platform that offers detailed insights on
              stocks, sectors, supply chains, and more.
            </p>
          </div>
          <div className="col-3 m-3">
            <img src={streakLogo} alt="logo" width="60%"/>
            <br/>
            <br/>
            <p>
              Systematic trading platform that allows you to create and backtest
              strategies without coding.
            </p>
          </div>
          <div className="col-3 m-3">
            <img src={smallcaseLogo} alt="logo" width="80%"/>
            <br/>
            <br/>
            <p>
              Thematic investing platform that helps you invest in diversified
              baskets of stocks on ETFs.
            </p>
          </div>
          <div className="col-3 m-3">
            <img src={dittoLogo} alt="logo" width="60%" />
            <br/>
            <br/>
            <p>
              Personalized advice on life and health insurance. No spam and no
              mis-selling.
            </p>
          </div>
        </div>
        <button type="button" className="btn btn-primary px-5 my-5 py-2"><h5>Sign up for free</h5></button>
      </div>
    </>
  );
}
