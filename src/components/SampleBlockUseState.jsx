import { useState } from "react";

export default function SampleBlockUsestate() {
  const [active, setActive] = useState(false)
  return (
    <div className='p-4'>
      <button onClick={() =>{setActive(!active)}}>
        Переключить
      </button>
      <p>{active.ToString()}</p>
    </div>
  );
}