import { signal, useSignal } from "@preact/signals";
import "./style.css";
import { Prompt } from "../../components/Prompt";

type Message = {
  content: string;
  role: "user" | "agent";
};

export function Home() {
  const messages = useSignal<Message[]>([]);
  const context = useSignal<number[]>([]);

  const handleNewMessage = async (message: string) => {
    messages.value = [...messages.value, { content: message, role: "user" }];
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

    messages.value = [...messages.value, { content: answer, role: "agent" }];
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

type MessageProps = {
  messages: Message[];
};

function Messages(props: MessageProps) {
  return (
    <div>
      <p>messages</p>
      {props.messages.map((message) => (
        <p style={{ textAlign: message.role === "user" ? "right" : "left" }}>
          {message.content}
        </p>
      ))}
    </div>
  );
}
