import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { google } from '@ai-sdk/google';
import { tools } from './tools';

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();
const context=`Students using college software/apps ( attendance portals, presentation tools, etc.) often face navigation issues, missing features, or app glitches. The goal is to provide clear, step-by-step instructions and user-level troubleshooting for these problems, especially for users not well-versed in tech.`
  //TODO TASK 1
  const systemPrompt = `You are a helpful assistant. If you don't know the answer, say you don't know.Be warm.No harsh answers. Use the context to answer the question. Context: ${context}`;

  const result = streamText({
    model: google('gemini-2.5-flash'),
    system: systemPrompt,
    messages: await convertToModelMessages(messages),

    //TODO TASK 2 - Tool Calling
    // tools,            // Uncomment to enable tool calling
    // maxSteps: 5,      // Allow multi-step tool use (model calls tool → gets result → responds)
  });

  return result.toUIMessageStreamResponse();
}
