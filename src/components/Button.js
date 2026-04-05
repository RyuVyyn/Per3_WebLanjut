import { useState } from "react";

function Button() {

  const [clicked, setClicked] = useState(false);

  return (
    <button onClick={() => setClicked(true)}>
      {clicked ? "Sudah di Klik" : "Klik Saya"}
    </button>
  );

}

export default Button;