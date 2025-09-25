import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="text-start flex flex-col justify-center text-white text-[28px] md:text-[64px] font-black font-['Current'] leading-[130%] md:leading-[86px] break-words">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="flex flex-col justify-center text-white text-[16px] md:text-[32px] font-medium leading-[130%] md:leading-[150%] break-words mt-8 md:mt-12">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="flex flex-col justify-center text-white text-[16px] md:text-[32px] font-medium leading-[130%] md:leading-[150%] break-words mt-8 md:mt-12">
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="text-[#DEDEDE] text-[12px] md:text-[16px] font-normal leading-[140%] md:leading-[150%] break-words mt-3">
        {children}
      </p>
    ),
    ul: ({ children }) => (
      <ul className="text-[#DEDEDE] text-[12px] md:text-[16px] font-normal leading-[140%] md:leading-[150%] break-words list-disc list-outside pl-4 md:ml-[90px] mt-3 [&>li>ul]:mt-0">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="text-[#DEDEDE] text-[12px] md:text-[16px] font-normal leading-[140%] md:leading-[150%] break-words list-decimal list-inside">
        {children}
      </ol>
    ),
    li: ({ children }) => (
      <li className="[&>ul>li]:md:-ml-20 [&>ul>li]:list-none [&>ul>li]:before:content-['-'] [&>ul>li]:before:mr-2 [&>ul>li]:before:absolute [&>ul>li]:before:-left-4 [&>ul>li]:relative">
        {children}
      </li>
    ),
    strong: ({ children }) => <strong className="text-white">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    ...components,
  };
}
