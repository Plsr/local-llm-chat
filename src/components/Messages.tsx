import Markdown from "react-markdown";
import { Message } from "./Message";
import "./messages.css";
import clsx from "clsx";
import type { TMessage } from "../pages/Home";

type MessageProps = {
  messages: TMessage[];
};

export function Messages(props: MessageProps) {
  return (
    <div className="flex flex-col gap-2">
      {props.messages.map((message) => (
        <Message message={message} />
      ))}
    </div>
  );
}
