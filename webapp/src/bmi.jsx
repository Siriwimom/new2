import { useRef, useState } from "react";

function BmiText({ bmi }) {
  if (bmi < 18.5)
    return (
      <>
        <h1>Underweight</h1>
        <img src="fatcat.webp" width={200} />
      </>
    );
  if (bmi > 30)
    return (
      <>
        <h1>Overweight</h1>
        <img src="Underweight-Cat.jpg" width={200} />
      </>
    );
  return (
    <>
      <h1>Normal</h1>
      <img src="Normalcat.jpg" width={200} />
    </>
  );
}

export default function Bmi() {
  const H_InputRef = useRef(null);
  const W_InputRef = useRef(null);
  const [bmi, setBmi] = useState(0.0);

  function CalculateBmi() {
    let w = parseFloat(W_InputRef.current.value);
    let h = parseFloat(H_InputRef.current.value) / 100;
    setBmi(w / (h * h));
  }

  return (
    <>
      Weight: <input ref={W_InputRef} type="number" /> kg.<br />
      Height: <input ref={H_InputRef} type="number" /> cm.<br />
      <button onClick={CalculateBmi}>Calculator</button>
      <br />
      Bmi: {bmi.toFixed(2)}
      <BmiText bmi={bmi} />
    </>
  );
}
