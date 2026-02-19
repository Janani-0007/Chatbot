'use client';
import MarkdownPreview from '@uiw/react-markdown-preview';
import { useEffect, useRef } from 'react';
import type { UIMessage } from 'ai';
import ChatMessage from './ChatMessage';
const source = `
Start a conversation with the AI by typing a message in the input box below and pressing Enter. The AI will respond to your message, and you can continue the conversation by sending more messages. Enjoy chatting!
`;

export default function MessageList({ messages }: { messages: UIMessage[] }) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (messages.length === 0) {
   return (
    <MarkdownPreview source={source} style={{ padding: 16 }} />
  )
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3">
      {messages.map(m => (
        <ChatMessage key={m.id} message={m} />
      ))}
      <div ref={endRef} />
    </div>
  );
}
