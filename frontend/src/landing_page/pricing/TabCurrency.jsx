export default function TabCurrency() {
  return (
    <>
      <div className="container px-2 text-left">
        <h4>Currency</h4>
        <table className="table table-bordered align-middle">
          <thead className="text-muted">
            <tr>
              <th></th>
              <th>
                <p>Equity delivery</p>
              </th>
              <th>
                <p>Equity intraday</p>
              </th>
              <th>
                <p>F&O - Futures</p>
              </th>
              <th>
                <p>F&O - Options</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Brokerage</p>
              </td>
              <td>
                <p>Zero Brokerage</p>
              </td>
              <td>
                <p>0.03% or Rs. 20/executed order whichever is lower</p>
              </td>
              <td>
                <p>0.03% or Rs. 20/executed order whichever is lower</p>
              </td>
              <td>
                <p>Flat Rs. 20 per executed order</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>STT/CTT</p>
              </td>
              <td>
                <p>0.1% on buy & sell</p>
              </td>
              <td>
                <p>0.025% on the sell side</p>
              </td>
              <td>
                <p>0.02% on the sell side</p>
              </td>
              <td>
                <ul>
                  <li>
                    0.125% of the intrinsic value on options that are bought and
                    exercised
                  </li>
                  <li>0.1% on sell side (on premium)</li>
                </ul>
              </td>
            </tr>
            <tr>
              <td>
                <p>Transaction charges</p>
              </td>
              <td>
                <p>
                  NSE: 0.00297%
                  <br />
                  BSE: 0.00375%
                </p>
              </td>
              <td>
                <p>
                  {" "}
                  NSE: 0.00297%
                  <br />
                  BSE: 0.00375%
                </p>
              </td>
              <td>
                <p>
                  NSE: 0.00173%
                  <br />
                  BSE: 0
                </p>
              </td>
              <td>
                <p>
                  NSE: 0.03503% (on premium)
                  <br />
                  BSE: 0.0325% (on premium)
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>GST</p>
              </td>
              <td>
                <p> 18% on (brokerage + SEBI charges + transaction charges)</p>
              </td>
              <td>
                <p>18% on (brokerage + SEBI charges + transaction charges)</p>
              </td>
              <td>
                <p>18% on (brokerage + SEBI charges + transaction charges)</p>
              </td>
              <td>
                <p>18% on (brokerage + SEBI charges + transaction charges)</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>SEBI charges</p>
              </td>
              <td>
                <p>₹10 / crore</p>
              </td>
              <td>
                <p>₹10 / crore</p>
              </td>
              <td>
                <p>₹10 / crore</p>
              </td>
              <td>
                <p>₹10 / crore</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Stamp charges</p>
              </td>
              <td>
                <p>0.015% or ₹1500 / crore on buy side</p>
              </td>
              <td>
                <p>0.003% or ₹300 / crore on buy side</p>
              </td>
              <td>
                <p>0.002% or ₹200 / crore on buy side</p>
              </td>
              <td>
                <p>0.03% or Rs. 20/executed order whichever is lower</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Brokerage</p>
              </td>
              <td>
                <p>Zero Brokerage</p>
              </td>
              <td>
                <p>0.03% or Rs. 20/executed order whichever is lower</p>
              </td>
              <td>
                <p>0.03% or Rs. 20/executed order whichever is lower</p>
              </td>
              <td>
                <p>Flat Rs. 20 per executed order</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Brokerage</p>
              </td>
              <td>
                <p>Zero Brokerage</p>
              </td>
              <td>
                <p>0.03% or Rs. 20/executed order whichever is lower</p>
              </td>
              <td>
                <p>0.03% or Rs. 20/executed order whichever is lower</p>
              </td>
              <td>
                <p>Flat Rs. 20 per executed order</p>
              </td>
            </tr>
          </tbody>
        </table>
        <h4 className="text-center">
          Calculate your costs upfront using our brokerage calculator
        </h4>
        <br />
      </div>
    </>
  );
}
