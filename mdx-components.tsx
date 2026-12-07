import type { MDXComponents } from 'mdx/types';
import {
  MdxAnchor,
  MdxBlockquote,
  MdxCode,
  MdxH1,
  MdxH2,
  MdxH3,
  MdxListItem,
  MdxOrderedList,
  MdxParagraph,
  MdxPre,
  MdxUnorderedList,
} from '@/components/MdxElements';

const components: MDXComponents = {
  h1: MdxH1,
  h2: MdxH2,
  h3: MdxH3,
  p: MdxParagraph,
  a: MdxAnchor,
  ul: MdxUnorderedList,
  ol: MdxOrderedList,
  li: MdxListItem,
  blockquote: MdxBlockquote,
  code: MdxCode,
  pre: MdxPre,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
