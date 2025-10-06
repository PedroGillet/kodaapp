import { useEffect, useId, useRef, useState } from "react";
import { Form } from "react-bootstrap";

export default function Zx6Inputs(
  {
    title,
    // type,
    placeholder
  }
    :
    {
      title?: string,
      // type?: "email" | "password" | "text",
      placeholder?: string
    }
) {

  const uniqueId: string = useId();
  // type IX6Type = [any, any, any, any, any, any];
  // const [x6digits, set_x6digits] = useState<IX6Type>(['', '', '', '', '', '']);
  const [indexFocused, set_indexFocused] = useState<number>(0);

  const inputsRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  const getTheX6Digits = (): {
    array: [any, any, any, any, any, any],
    string: string
  } => {
    const _arr_ = [];
    for (const inputRef of inputsRefs) {
      _arr_.push(inputRef.current?.value);
    }
    return {
      string: _arr_.join(""),
      array: [
        _arr_[0], _arr_[1], _arr_[2],
        _arr_[3], _arr_[4], _arr_[5]
      ]
    };
  }


  const CheckInput = (input: HTMLInputElement, inputIndex: number) => {
    if (!/^\d+$/.test(input.value)) {
      input.value = "";
      return;
    }
    if (inputsRefs[indexFocused + 1] !== undefined) {
      inputsRefs[indexFocused + 1].current?.focus();
      set_indexFocused(indexFocused + 1);
    }
    else {
      // here mean that we added the latest digit
      console.log("The digits ended...");
      console.log(`getTheX6Digits(): ${getTheX6Digits().array} ${getTheX6Digits().string}`);
      console.log("Here need some event that will disable and will start processing the x6 digits codes...");
      input.blur();
      set_indexFocused(-1);
    }
  }
  /*const inputPartOnKeyUp = (event: React.KeyboardEvent<HTMLInputElement>, inputIndex: number) => {
    event.target
  }
  const inputPartOnChange = (event: React.ChangeEvent<HTMLInputElement>, inputIndex: number) => { }*/

  useEffect(() => {
    console.log("useEffect init Zx6Inputs.tsx");
    inputsRefs[0].current?.focus();
  }, []);

  return <div className="z-input">

    {
      title !== undefined && title !== ""
        ?
        <p className="label">
          {title}
        </p>
        :
        null
    }
    <div className="x6-inputs-grid">
      {
        inputsRefs.map((inputRef: React.RefObject<HTMLInputElement | null>, keyInput: number) => {
          return <Form.Control
            // placeholder={placeholder !== undefined ? placeholder : ""}
            id={`${uniqueId}-${keyInput}`}
            key={`key-ref-${uniqueId}-${keyInput}`}
            className={indexFocused === keyInput ? 'active' : ''}
            ref={inputRef}
            type="text"
            maxLength={1}
            // onKeyDown={}
            onKeyUp={(event: React.KeyboardEvent<HTMLInputElement>) => {
              // inputPartOnKeyUp(event, keyInput)
              CheckInput(event.currentTarget, keyInput);
            }}
            /*onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
              // inputPartOnChange(event, keyInput)
              CheckInput(event.currentTarget, keyInput);
            }}*/
            onClick={(event: React.MouseEvent<HTMLInputElement>) => {
              event.currentTarget.value = "";
              set_indexFocused(keyInput);
            }}
            onFocus={(event: React.FocusEvent<HTMLInputElement>) => {
              event.currentTarget.value = "";
            }}
          // onFocus={}
          />
        })
      }
    </div>

  </div>

}