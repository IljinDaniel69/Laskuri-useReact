import React, { createContext, useReducer } from "react";

const initialState = { laskuri: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "KASVATA":
      return { laskuri: state.laskuri + 1 };
    case "VAHENNA":
      return { laskuri: state.laskuri - 1 };
    case "NOLLAA":
      return { laskuri: 0 };
    default:
      throw new Error("Tuntematon toiminto: " + action.type);
  }
}
   
const LaskuriContext = createContext();

function LaskuriProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <LaskuriContext.Provider value={{ state, dispatch }}>
      {children}
    </LaskuriContext.Provider>
  );
}

export { LaskuriContext, LaskuriProvider };