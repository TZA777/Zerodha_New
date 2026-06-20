    export default function Charges() {
    return (
        <>
        <div className="text-center  p-5 m-5">
            <div className="text-start m-5">
            <h4>Charges for account opening</h4>
            <br />
            <table className="table table-bordered table-stripped  ">
                <thead>
                <tr>
                    <th>Type of account</th>
                    <th>Charges</th>
                </tr>
                </thead>
                <tbody>
                <tr>
                    <td>Online account</td>
                    <td>Free</td>
                </tr>
                <tr>
                    <td>Offline account</td>
                    <td>Free</td>
                </tr>
                <tr>
                    <td>NRI account (offline only)</td>
                    <td>₹ 500</td>
                    
                </tr>
                                <tr>
                    <td>NRI account (offline only)</td>
                    <td>₹ 500</td>
                </tr>
                </tbody>
            </table>
            </div>
        </div>
        </>
    );
    }
