import { signal, useSignal } from "@preact/signals";
import "./style.css";

export function Home() {
  const messages = useSignal<string[]>([]);
  const context = useSignal<number[]>([]);

  const handleNewMessage = async (message: string) => {
    messages.value = [...messages.value, message];
    await getLLMResponse(message);
  };

  const getLLMResponse = async (message: string) => {
    const res = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      body: JSON.stringify({
        model: "gemma3:latest",
        prompt: message,
        stream: false,
        context: context.value,
      }),
    });

    const parsedRes = await res.json();
    const answer = parsedRes.response;

    messages.value = [...messages.value, answer];
    context.value = [...parsedRes.context];
  };

  return (
    <div class="home">
      <div class="messages">
        <Messages messages={messages.value} />
      </div>
      <div class="prompt">
        <Prompt onChange={handleNewMessage} />
      </div>
    </div>
  );
}

function Messages(props) {
  return (
    <div>
      <p>messages</p>
      {props.messages.map((message) => (
        <p>{message}</p>
      ))}
    </div>
  );
}

type PromptProps = {
  onChange: (message: string) => void;
};

function Prompt(props: PromptProps) {
  const input = signal<string>("");

  const handleChange = () => {
    props.onChange(input.value);
  };

  return (
    <>
      <input
        placeholder="message"
        value={input}
        onChange={(e) => {
          input.value = e.currentTarget.value;
        }}
      />
      <button onClick={handleChange}>Send</button>
    </>
  );
}
