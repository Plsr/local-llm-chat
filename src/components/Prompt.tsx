import "./prompt.css";
import { useState } from "preact/hooks";

type PromptProps = {
  onChange: (message: string) => void;
};

export function Prompt(props: PromptProps) {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = () => {
    props.onChange(inputValue);
    setInputValue("");
  };

  return (
    <div class="prompt">
      <textarea
        placeholder="message"
        value={inputValue}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            props.onChange(e.currentTarget.value);
          }
        }}
        onChange={(e) => {
          setInputValue(e.currentTarget.value);
        }}
      />
      <button onClick={handleSubmit}>
        <Icon />
      </button>
    </div>
  );
}

const Icon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="lucide lucide-send-icon lucide-send"
    >
      <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
      <path d="m21.854 2.147-10.94 10.939" />
    </svg>
  );
};
