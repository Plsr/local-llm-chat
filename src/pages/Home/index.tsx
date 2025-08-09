import { signal, useSignal } from "@preact/signals";
import "./style.css";
import { Prompt } from "../../components/Prompt";
import { Messages } from "../../components/Messages";
import Markdown from "react-markdown";
import { Message } from "../../components/Message";
import { useState } from "preact/hooks";

export type TMessage = {
  content: string;
  role: "user" | "agent";
};

export function Home() {
  const messages = useSignal<TMessage[]>([]);
  const context = useSignal<number[]>([]);
  const currentAnswer = useSignal<string>("");
  const [thinking, setThinking] = useState(false);

  const handleNewMessage = async (message: string) => {
    messages.value = [...messages.value, { content: message, role: "user" }];
    await getLLMResponse(message);
  };

  const getLLMResponse = async (message: string) => {
    setThinking(true);
    await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      body: JSON.stringify({
        model: "gemma3:latest",
        prompt: message,
        context: context.value,
      }),
    })
      .then((response) => {
        const reader = response.body.getReader();
        // read() returns a promise that resolves when a value has been received
        reader.read().then(function pump({ done, value }) {
          if (done) {
            // Do something with last chunk of data then exit reader
            messages.value = [
              ...messages.value,
              { content: currentAnswer.value, role: "agent" },
            ];

            currentAnswer.value = "";
            return;
          }
          // console.log(value);
          const text = new TextDecoder().decode(value);
          const jsonText = JSON.parse(text);
          const partialResponse = jsonText.response;
          console.log(partialResponse);
          currentAnswer.value = currentAnswer + partialResponse;
          // Otherwise do something here to process current chunk

          // Read some more, and call this function again
          return reader.read().then(pump);
        });
      })
      .catch((err) => console.error(err))
      .finally(() => setThinking(false));
  };

  return (
    <div class="home">
      <div class="messages">
        <Messages messages={messages.value} />
        {currentAnswer.value && (
          <div className="mt-2 w-full flex">
            <Message
              message={{ role: "agent", content: currentAnswer.value }}
            />
          </div>
        )}
        {thinking && (
          <div class="flex gap-x-2">
            <span class="sr-only">Loading...</span>
            <div class="h-2 w-2 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div class="h-2 w-2 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div class="h-2 w-2 bg-white rounded-full animate-bounce"></div>
          </div>
        )}
      </div>
      <div class="prompt">
        <Prompt onChange={handleNewMessage} />
      </div>
    </div>
  );
}
