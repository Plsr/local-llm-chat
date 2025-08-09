import clsx from "clsx";
import type { TMessage } from "../pages/Home";
import Markdown from "react-markdown";

export const Message = ({ message }: { message: TMessage }) => {
  return (
    <div
      className={clsx(
        ` rounded-lg inline-flex flex-col px-4 py-2`,
        message.role === "user" && "ml-auto text-right bg-stone-500",
        message.role === "agent" && "mr-auto text-left self-start bg-stone-800"
      )}
    >
      <Markdown>{message.content}</Markdown>
    </div>
  );
};
