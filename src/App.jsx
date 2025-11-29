import { useState } from "react";
import "./App.css";

function App() {
  const [pincode, setPincode] = useState("");
  const [data, setData] = useState([]);
  const [filterText, setFilterText] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [message,setMessage]=useState("")

  const handleLookup = async () => {
    setErrorMsg("");
    if (pincode.length !== 6) {
      setErrorMsg("Pincode must be 6 digits.");
      return;
    }

    try {
      setLoading(true);
      setData([]);
      const response = await fetch(
        `https://api.postalpincode.in/pincode/${pincode}`
      );
      const result = await response.json();
      console.log(result);
      if (result[0].Status !== "Success") {
        setErrorMsg("Couldn’t find the postal data you’re looking for…");
        setLoading(false);
        return;
      }
      setMessage(result[0].Message)
      setData(result[0].PostOffice);
      setLoading(false);
    } catch (err) {
      setErrorMsg("Something went wrong. Try again.");
      setLoading(false);
    }
  };
  const filteredData = data.filter((item) =>
    item.Name.toLowerCase().includes(filterText.toLowerCase())
  );
  const noFilteredResult =
    !loading && data.length > 0 && filteredData.length === 0;
  return (
    <div className="container">
      {data.length === 0 && !loading && (
        <div>
          <header>
            <h1>Enter Pincode</h1>
          </header>
          <div>
            <input
              className="form-input"
              type="text"
              placeholder="Pincode"
              maxLength={6}
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
            />
            <button
              type="submit"
              onClick={handleLookup}
              className="form-button"
            >
              Lookup
            </button>
            {errorMsg && <p className="error">{errorMsg}</p>}
          </div>
        </div>
      )}

      <div>
        {loading && <div className="loader">.</div>}

        {data.length > 0 && (
          <div>
            <h1>Pincode: {pincode}</h1>
            <p><b>Message: </b>{message}</p>
            <input
              type="text"
              placeholder="Filter"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              className="form-input"
            />
          </div>
        )}

        {noFilteredResult && (
          <p className="error">
            Couldn’t find the postal data you’re looking for…
          </p>
        )}

        <div className="card-container">
          {filteredData.map((office) => (
            <div key={office.Name} className="card">
              <p>
                <strong>Name:</strong> {office.Name}
              </p>
              <p>
                <strong>Branch Type:</strong> {office.BranchType}
              </p>
              <p>
                <strong>Delivery Status:</strong> {office.DeliveryStatus}
              </p>

              <p>
                <strong>District:</strong> {office.District}
              </p>
              <p>
                <strong>Division:</strong> {office.Division}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
