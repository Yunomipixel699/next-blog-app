import MarkdownContent from "@/app/_components/MarkdownContent";

type Props = {
  value: string;
  onChange: (value: string) => void;
  rows?: number;
};

const MarkdownEditor: React.FC<Props> = ({ value, onChange, rows = 12 }) => (
  <div className="space-y-2">
    <textarea
      id="content"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      placeholder="Markdownで入力できます"
      className="w-full rounded border p-2 font-mono text-sm"
      required
    />
    <div className="text-sm font-bold text-slate-500">プレビュー</div>
    <div className="min-h-24 rounded border border-dashed border-slate-400 p-3">
      <MarkdownContent content={value} />
    </div>
  </div>
);

export default MarkdownEditor;