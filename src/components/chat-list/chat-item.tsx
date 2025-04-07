import { useEffect, useRef, useState } from "react";
import { fetchEventSource } from "@microsoft/fetch-event-source";
import { useChatStore } from "./useChatStore";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";

export type ChatItemProps = {
  type: "human" | "ai";
  content?: string;
  render?: (item) => React.ReactNode;
  isCreate?: boolean; // 是否创建会话
  id?: any; // 会话id
  query?: any; // 会话问题
  status?: string;
  onContentChange?: () => void;
};

function ChatItem(props: ChatItemProps) {
  const {
    type,
    content: contentProps,
    render,
    isCreate,
    status,
    id,
    query,
  } = props;
  const { connectLoading, setChatStore } = useChatStore();
  const [content, setContent] = useState("");

  useEffect(() => {
    setContent(contentProps || "");
  }, [contentProps]);

  useEffect(() => {
    if (isCreate && query && status !== "done") {
      createES();
    }
  }, [isCreate]);

  async function createES() {
    const abortController = new AbortController();
    setChatStore({
      connectLoading: true,
      abortController,
    });
    fetchEventSource(`/api/assistant/stream/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", accept: "*/*" },
      body: JSON.stringify({
        use_search: true,
        messages: [
          {
            role: "user",
            content: query,
          },
        ],
      }),
      signal: abortController.signal,
      onopen() {
        setChatStore({
          connectLoading: false,
          createLoading: true,
        });
        return;
      },
      onmessage(event) {
        const data = JSON.parse(event.data);
        const text = data?.text || "";
        setContent((pre) => (pre += text));
        props.onContentChange?.();
      },
      onclose() {
        setChatStore({
          createLoading: false,
        });
      },
      onerror(err) {
        setChatStore({
          connectLoading: false,
          createLoading: false,
        });
        throw err;
      },
    });
  }

  if (render) {
    return render(props);
  }

  if (type === "human") {
    return <div className="human-item">{content}</div>;
  }

  return (
    <div className="ai-item">
      {isCreate && connectLoading && status !== "done" && "loading"}
      <ReactMarkdown rehypePlugins={[rehypeRaw]}>{content}</ReactMarkdown>
    </div>
  );
}

export default ChatItem;
