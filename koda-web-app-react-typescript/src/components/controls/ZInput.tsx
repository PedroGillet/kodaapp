import { useId, useState } from "react";
import { Form } from "react-bootstrap";

export default function ZInput(
  {
    title,
    type,
    placeholder
  }
    :
    {
      title?: string,
      type?: "email" | "password" | "text",
      placeholder?: string
    }
) {

  const uniqueId: string = useId();
  const [forceText, set_forceText] = useState<boolean>(false);

  return <div className="z-input">

    {
      title !== undefined && title !== ""
        ?
        <label htmlFor={uniqueId}>{title}</label>
        :
        null
    }
    <Form.Control
      type={type !== undefined ? type : "text"}
      placeholder={placeholder !== undefined ? placeholder : ""}
      id={uniqueId}
    />

  </div>

}