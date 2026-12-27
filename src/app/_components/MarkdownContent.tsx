import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";

type Props = {
  content: string;
};

const MarkdownContent: React.FC<Props> = ({ content }) => (
  <div className="prose prose-slate max-w-none">
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkBreaks]}
      // 順番が重要: HTMLを解釈してから、危険なタグや属性を除去する
      rehypePlugins={[rehypeRaw, rehypeSanitize]}
    >
      {content}
    </ReactMarkdown>
  </div>
);

export default MarkdownContent;