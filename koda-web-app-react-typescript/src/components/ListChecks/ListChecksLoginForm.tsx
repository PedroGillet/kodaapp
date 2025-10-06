import type { IListCheck } from "../../interface/lists";

export default function ListChecksLoginForm(
  {
    list
  }
    :
    {
      list: IListCheck[]
    }
) {

  /*
  demo list:
  const list: IListCheck[] = [
    {
      title: "Must not contain your name or email",
      checked: true,
    },
    {
      title: "At least 8 characters",
      checked: false,
    },
    {
      title: "Contains a symbol or a number",
      checked: false,
    },
  ];*/

  return <ul className="list-checks-login-form">
    {
      list.map((checkItem: IListCheck, keyIndexCheckItem: number) => {
        return <li
          key={`list-check-item-${keyIndexCheckItem}`}
          className={checkItem.checked === true ? 'checked' : ''}>{checkItem.title}</li>
      })
    }
  </ul>
}