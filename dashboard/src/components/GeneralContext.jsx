// import React, { createContext,useState } from "react";

// import BuyActionWindow from "./BuyActionWindow";

//  export const Context = createContext({
//   openBuyWindow: (uid) => {},
//   closeBuyWindow: () => {},
// });

// const ContextProvider = (props) => {
//   const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
//   const [selectedStockUID, setSelectedStockUID] = useState("");

//   const handleOpenBuyWindow = (uid) => {
//     setIsBuyWindowOpen(true);
//     setSelectedStockUID(uid);
//   };

//   const handleCloseBuyWindow = () => {
//     setIsBuyWindowOpen(false);
//     setSelectedStockUID("");
//   };

//   return (
//     <Context.Provider
//       value={{
//         openBuyWindow: handleOpenBuyWindow,
//         closeBuyWindow: handleCloseBuyWindow,
//       }}
//     >
//       {props.children}
//       {isBuyWindowOpen && <BuyActionWindow uid={selectedStockUID} />}
//     </Context.Provider>
//   );
// };


// export default ContextProvider;


import React, { createContext, useState } from "react";
import BuyActionWindow from "./BuyActionWindow";
import { ClosedCaptionDisabledSharp } from "@mui/icons-material";

export const Context = createContext({
  openBuyWindow: (uid) => {},
  closeBuyWindow: () => {},
});

export const ContextProvider = ({ children }) => {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [selectedStockUID, setSelectedStockUID] = useState("");

  const handleOpenBuyWindow = (uid) => {
    setIsBuyWindowOpen(true);
    setSelectedStockUID(uid);
    //console.log(uid);
    //console.log('check at handleOpenBuyWindow');
  };

  const handleCloseBuyWindow = () => {
    setIsBuyWindowOpen(false);
    setSelectedStockUID("");
  };

  return (
    <Context.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,
      }}
    >
      {children}
      {isBuyWindowOpen && <BuyActionWindow uid={selectedStockUID} />}
    </Context.Provider>
  );
};

// IMPORTANT!!
export default ContextProvider;

