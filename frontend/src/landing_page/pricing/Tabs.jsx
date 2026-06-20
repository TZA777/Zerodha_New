import { useState } from "react";

import TabEquity from "./TabEquity.jsx";
import TabCurrency from "./TabCurrency.jsx";
import TabCommodity from "./TabCommodity.jsx";

export default function Tabs() {
  const [activeTab, setActiveTab] = useState("equity");

  return (
    <>
      <div className="px-5 ">
        {/* Tabs */}
        <ul className="nav nav-tabs">
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "equity" ? "active" : ""}`}
              onClick={() => setActiveTab("equity")}
            >
              <h4>Equity</h4>
            </button>
          </li>
          <li class="nav-item">
            <button
              className={`nav-link ${activeTab === "currency" ? "active" : ""}`}
              onClick={() => setActiveTab("currency")}
            >
              <h4>Currency</h4>
            </button>
          </li>
          <li class="nav-item">
            <button
              className={`nav-link ${
                activeTab === "Commodity" ? "active" : ""
              }`}
              onClick={() => setActiveTab("commodity")}
            >
              <h4>Commodity</h4>
            </button>
          </li>
        </ul>
        <br />
        <br />
        {/* Tables */}
        <div className="mt-3">
          {activeTab === "equity" && <TabEquity />}
          {activeTab === "currency" && <TabCurrency />}
          {activeTab === "commodity" && <TabCommodity />}
        </div>
      </div>
    </>
  );
}
