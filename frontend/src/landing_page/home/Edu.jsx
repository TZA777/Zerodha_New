import varsity from "../../assets/images/education.svg"
export default function Edu() {
  return (
    <div className="container">
        <div className="row my-5 p-3">
            <div className="col-6 d-flex justify-content-center align-items-center">
                <img src={varsity} alt="varasity" />
            </div>
            <div className="col-6 d-flex flex-column justify-content-center align-items-start">
                <h4>Free and open market education</h4>
                <p className="my-3">Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                <a href="#">Varsity <i class="fa-solid fa-arrow-right"></i></a>
                <p className="my-3">TradingQ&amp;A, the most active trading and investment community in India for all your market related queries.</p>
                <a href="#">TradingQ&amp;A <i class="fa-solid fa-arrow-right"></i></a>
         
           
            </div>
        </div>

    </div>  
  )
   
} 







