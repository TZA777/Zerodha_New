export default function AddOn() {
  return (
    <>
      <div className="container p-5 m-5">
        <h4>Charges for optional value added services</h4>
        <br/>
        <table className="table table-bordered table-striped">
            <thead className="text-muted">
                <tr>
                    <th >Services</th>
                    <th >Billing Frequency</th>
                    <th > Charges</th>
                </tr>
            </thead>
            <tbody className="text-muted">
                <tr>
                    <td>Tickertape</td>
                    <td>Monthly / Annual</td>
                    <td>Free: 0 | Pro: 249/2399</td>
                </tr>
                                <tr>
                    <td>Smallcase</td>
                    <td>	Per transaction</td>
                    <td>Buy & Invest More: 100 | SIP: 10</td>
                </tr>
                <tr>
                    <td>Kite Connect</td>
                    <td>Monthly</td>
                    <td>Connect: 500 | Personal: Free</td>
                </tr>

            </tbody>
        </table>
      </div>
    </>
  );
}
