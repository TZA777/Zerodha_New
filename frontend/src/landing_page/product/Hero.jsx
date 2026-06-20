import kite from "../../assets/images/kite.png";
import appStore from "../../assets/images/appstoreBadge.svg";
import googlePlay from "../../assets/images/googlePlayBadge.svg";
import console from "../../assets/images/console.png";
import coinImg from "../../assets/images/coin.png";
import varsityImg from "../../assets/images/varsity.png";
import kiteconnetImg from "../../assets/images/kiteconnect.png";

export default function () {
  return (
    <>
      <div className="container mt-5 pt-5 text-muted">
        <div className="text-center">
          <h3>Zerodha Products</h3>
          <h5>Sleek, modern, and intuitive trading platforms</h5>
          <p>
            Check out our{" "}
            <a href="#" style={{ textDecoration: "none" }}>
              investment offerings →
            </a>
          </p>
        </div>

        {/* left image section  */}
        <div className="row my-5 py-5 d-flex align-items-center">
          <div className="col-8">
            <img src={kite} alt="kite_img" width="90%"></img>
          </div>
          <div className="col-4 text-muted">
            <h4>Kite</h4>
            <br></br>
            <h6>
              Our ultra-fast flagship trading platform with streaming market
              data, advanced charts, an elegant UI, and more. Enjoy the Kite
              experience seamlessly on your Android and iOS devices.
            </h6>
            <br />
            <p>
              <a href="#" style={{ textDecoration: "none" }}>
                Try Demo→
              </a>{" "}
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              <a href="#" style={{ textDecoration: "none" }}>
                Learn More→
              </a>
            </p>
            <br />
            <div>
              <img src={googlePlay} alt="googlePlay" width="40%" />
              &nbsp;&nbsp;&nbsp;
              <img src={appStore} alt="appStore Badge" width="35%" />
            </div>
          </div>
        </div>

        {/* right image section  */}
        <div className=" row d-flex align-items-center">
          <div className="col-4 text-muted ">
            <h4>Console</h4>
            <br />
            <h6>
              The central dashboard for your Zerodha account. Gain insights into
              your trades and investments with in-depth reports and
              visualisations.
            </h6>
            <br />
            <a href="#" style={{ textDecoration: "none" }}>
              Learn more<i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
          <div className="col-8">
            <img src={console} alt="console_image" width="80%" />
          </div>
        </div>

        {/* left image section  */}
        <div className="row my-5 py-5 d-flex align-items-center">
          <div className="col-8">
            <img src={coinImg} alt="coin_img" width="90%"></img>
          </div>
          <div className="col-4 text-muted">
            <h4>Coin</h4>
            <br></br>
            <h6>
              Buy direct mutual funds online, commission-free, delivered
              directly to your Demat account. Enjoy the investment experience on
              your Android and iOS devices.
            </h6>
            <br />
            <p>
              <a href="#" style={{ textDecoration: "none" }}>
                Coin →
              </a>
            </p>
            <br />
            <div>
              <img src={googlePlay} alt="googlePlay" width="40%" />
              &nbsp;&nbsp;&nbsp;
              <img src={appStore} alt="appStore Badge" width="35%" />
            </div>
          </div>
        </div>

        {/* right image section  */}
        <div className=" row d-flex align-items-center">
          <div className="col-4 text-muted ">
            <h4>Kite Connect API</h4>
            <br />
            <h6>
              Build powerful trading platforms and experiences with our super
              simple HTTP/JSON APIs. If you are a startup, build your investment
              app and showcase it to our clientbase.
            </h6>
            <br />
            <a href="#" style={{ textDecoration: "none" }}>
              Kite Connect <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
          <div className="col-8">
            <img src={kiteconnetImg} alt="console_image" width="80%" />
          </div>
        </div>

        {/* left image section  */}
        <div className="row my-5 py-5 d-flex align-items-center">
          <div className="col-8">
            <img src={varsityImg} alt="kite_img" width="70%"></img>
          </div>
          <div className="col-4 text-muted">
            <h4>Varsity mobile</h4>
            <br></br>
            <h6>
              An easy to grasp, collection of stock market lessons with in-depth
              coverage and illustrations. Content is broken down into bite-size
              cards to help you learn on the go.
            </h6>
            <br />
           
            <br />
            <div>
              <img src={googlePlay} alt="googlePlay" width="40%" />
              &nbsp;&nbsp;&nbsp;
              <img src={appStore} alt="appStore Badge" width="35%" />
            </div>
          </div>
        </div>

        
      </div>
    </>
  );
}
