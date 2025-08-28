import React, { useContext } from "react";
import { LaskuriContext } from "./laskuriContext";
import Naytto from "./Naytto";

function Laskuri() {
  const { dispatch } = useContext(LaskuriContext);

  return (
    <div>
      <Naytto />
      <button onClick={() => dispatch({ type: "KASVATA" })}>+1</button>
      <button onClick={() => dispatch({ type: "VAHENNA" })}>-1</button>
      <button onClick={() => dispatch({ type: "NOLLAA" })}>Nollaa</button>
    </div>
  );
}

export default Laskuri;