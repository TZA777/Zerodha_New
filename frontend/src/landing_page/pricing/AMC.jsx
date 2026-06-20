export default function AMC() {
  return (
    <>
      <div className="text-center mx-5 p-5 m-5">
        <div className="text-start">
          <h4>Demat AMC (Annual Maintenance Charge)</h4>
          <br />
          <table className="table table-bordered table-striped ">
            <thead>
              <tr>
                <th>Value of holdings</th>
                <th>AMC</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Up to ₹4 lakh</td>
                <td>Free</td>
              </tr>
              <tr>
                <td>₹4 lakh - ₹10 lakh</td>
                <td>₹ 100 per year, charged quarterly*</td>
              </tr>
              <tr>
                <td>Above ₹10 lakh</td>
                <td>₹ 300 per year, charged quarterly</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
