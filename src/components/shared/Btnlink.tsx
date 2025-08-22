interface BtnlinkProps {
  href: string;
  text: string;
  className?: string;
}

export const Btnlink = ({ href, text ,className="" }: BtnlinkProps) => {
  return (
    <a href={href} className={`px-6 py-3 rounded-full outline-none relative overflow-hidden brorder dark:bg-violet-600 cursor-pointer transform transition duration-300 hover:scale-[1.1] ${className}`}  >
<span className="relative z-10 text-white">{text}</span>
    </a>
  );
};