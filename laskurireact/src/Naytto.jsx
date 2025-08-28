import React, { useContext } from "react";
import { LaskuriContext } from "./laskuriContext";

function Naytto() {
  const { state } = useContext(LaskuriContext);

  return <h1>Laskuri: {state.laskuri}</h1>;
}

export default Naytto;