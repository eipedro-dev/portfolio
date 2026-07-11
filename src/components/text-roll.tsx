export default function TextRoll({ children }: { children: string }) {
  return (
    <span className="block h-[20px] overflow-hidden">
      <span className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-translate-y-1/2">
        <span className="flex h-[20px] items-center">{children}</span>
        <span className="flex h-[20px] items-center">{children}</span>
      </span>
    </span>
  );
}
