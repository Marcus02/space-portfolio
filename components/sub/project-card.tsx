import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  src: string;
  title: string;
  description: string;
  link: string;
};

export const ProjectCard = ({
  src,
  title,
  description,
  link,
}: ProjectCardProps) => {
  return (
    <div className="relative overflow-hidden rounded-lg shadow-lg border border-[#2A0E61] bg-[#030014]">
      <Image
        src={src}
        alt={title}
        width={1000}
        height={1000}
        className="w-full object-contain"
      />

      <div className="relative p-4">
        <h1 className="text-2xl font-semibold text-white mb-3">{title}</h1>
        <p className="mt-2 text-gray-300 mb-4">{description}</p>
        
        <Link
          href={link}
          target="_blank"
          rel="noreferrer noopener"
          className="py-2 button-primary text-center text-white cursor-pointer rounded-lg max-w-[200px] inline-block"
        >
          Live Link
        </Link>
      </div>
    </div>
  );
};
