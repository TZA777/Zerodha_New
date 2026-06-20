import image from "../../assets/images/steps-acop.png";

export default function DematAccount() {
  return (
    <>
      <div className="container bg-light py-5" >
        <h4 className="text-center py-5">Steps to open a demat account with Zerodha</h4>
        <div className="row">
          <div className="col-7">
            <img src={image} alt="demat account image" width="80%"/>
          </div>
          <div className="col-5 justify-content-left aline-items-center py-5 my-5">
            
            <h4>1. Enter the requested details</h4>
            <h4>2. Complete e-sign & verification </h4>
            <h4>3. Start investing!</h4>
          </div>
        </div>
      </div>
    </>
  );
}
