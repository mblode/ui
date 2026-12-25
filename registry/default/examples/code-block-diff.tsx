import { CodeBlock, CodeBlockContent, CodeBlockLine } from "@/registry/default/ui/code-block";

export default function CodeBlockDiff() {
  return (
    <CodeBlock className="max-w-lg" size="sm">
      <CodeBlockContent>
        <CodeBlockLine>const total = items.reduce(</CodeBlockLine>
        <CodeBlockLine variant="removed">{"  (sum, item) => sum + item.price,"}</CodeBlockLine>
        <CodeBlockLine variant="added">
          {"  (sum, item) => sum + item.price * item.quantity,"}
        </CodeBlockLine>
        <CodeBlockLine>{"  0,"}</CodeBlockLine>
        <CodeBlockLine>);</CodeBlockLine>
      </CodeBlockContent>
    </CodeBlock>
  );
}
