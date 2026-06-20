export default function Account() {
  return (
    <>
      <div className="container py-5 my-5 ">
        <h3 className="text-center text-muted">
          Explore different account types
        </h3>
        <div className="row justify-content-center aline-items-center">
          <div
            className="col-3 p-3 m-4"
            style={{ border: "2px solid #ccc", borderRadius: "5px" }}
          >
            <h5>Individual Account</h5>
            <p>Invest in equity, mutual funds and derivatives</p>
          </div>
          <div
            className="col-3 p-3 m-4"
            style={{ border: "2px solid #ccc", borderRadius: "5px" }}
          >
            <h5>HUF Account</h5>
            <p>Invest in equity, mutual funds and derivatives</p>
          </div>
          <div
            className="col-3 p-3 m-4"
            style={{ border: "2px solid #ccc", borderRadius: "5px" }}
          >
            <h5>NRI Account</h5>
            <p>Invest in equity, mutual funds and derivatives</p>
          </div>
          <div
            className="col-3 p-3 m-4"
            style={{ border: "2px solid #ccc", borderRadius: "5px" }}
          >
            <h5>Minor Account</h5>
            <p>Invest in equity, mutual funds and derivatives</p>
          </div>
          <div
            className="col-3 p-3 m-4"
            style={{ border: "2px solid #ccc", borderRadius: "5px" }}
          >
            <h5>Corporate/LLP/Partnership Account</h5>
            <p>Invest in equity, mutual funds and derivatives</p>
          </div>
        </div>
      </div>
    </>
  );
}
