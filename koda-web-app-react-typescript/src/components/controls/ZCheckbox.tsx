import { useId, useState } from "react"

export default function ZCheckbox() {

  const [checked, set_checked] = useState<boolean>(false);
  const inputId: string = useId();

  return <label className="z-checkbox" htmlFor={inputId}>
    <input
      id={inputId}
      style={{
        display: 'none'
      }}
      type="checkbox"
      checked={checked} onChange={() => {
        set_checked(!checked)
        console.log("Check / Uncheck works");
      }} />
    <span>Remember for 30 days</span>
  </label>
}