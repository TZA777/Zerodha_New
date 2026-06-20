import signupImg from "../../assets/images/signup.png";

export default function Hero() {
  return (
    <>
      <div>
        <div className="mt-5 pt-5">
          <h3 className="text-center text-muted">
            Open a free demat and trading account online
          </h3>
          <br />
          <h5 className="text-center text-muted">
            Start investing brokerage free and join a community of 1.6+ crore
            investors and traders
          </h5>
        </div>
        <div className="container my-3 ">
          <div className="row ">
            <div className="col-7 my-5 py-5 text-center">
              <img src={signupImg} alt="signup img" width="80%" />
            </div>
            <div className="col-5 my-5 py-5">
              <form action="#">
                <label htmlFor="mobile" className="form-label">
                  <h4>SignUp Now</h4>
                  <br />
                  <h6 className="text-muted">
                    Or track your existing application
                  </h6>
                </label>
                <input
                  type="text"
                  className="form-control text-muted"
                  id="mobile"
                  placeholder="Enter your mobile number"
                  style={{ fontSize: "25px" }}
                />
                <br />
                <button
                  type="submit"
                  className="btn btn-primary px-5"
                  style={{ fontSize: "20px" }}
                >
                  GET OTP
                </button>
                <br />
                <br />
                <p className="text-muted" style={{ fontSize: "12px" }}>
                  By signing up, you agree to our Terms & Conditions and Privacy
                  Policy
                </p>
                <p className="text-muted" style={{ fontSize: "12px" }}>
                 Looking to open NRI account? Click here
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
