import type { Element, ElementContent, Root, RootContent } from 'hast';
import rehypeHighlight from 'rehype-highlight';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';

// A URL is safe when it has no scheme (relative, #anchor) or an allowed one.
const SAFE_URL = /^(?:(?:https?|mailto):|[^:]*(?:[/?#]|$))/i;

function wrapTable(table: Element): Element {
  return {
    type: 'element',
    tagName: 'div',
    properties: {
      className: ['table-scroll'],
      tabIndex: 0,
      role: 'region',
      ariaLabel: 'Table',
    },
    children: [table],
  };
}

function transformChildren(parent: Root | Element): void {
  parent.children = parent.children.map((child: RootContent): ElementContent => {
    if (child.type !== 'element') return child as ElementContent;

    for (const key of ['href', 'src']) {
      const url = child.properties[key];
      if (typeof url === 'string' && !SAFE_URL.test(url)) delete child.properties[key];
    }
    transformChildren(child);

    return child.tagName === 'table' ? wrapTable(child) : child;
  });
}

/** Drop unsafe link/image URLs and make wide tables scrollable. */
function rehypePostProcess() {
  return (tree: Root) => transformChildren(tree);
}

// Raw HTML in the Markdown is dropped: remark-rehype ignores it by default.
const processor = unified()
  .use(remarkParse)
  // singleTilde off so prose like "~5ms to ~10ms" is not struck through.
  .use(remarkGfm, { singleTilde: false })
  .use(remarkRehype)
  .use(rehypePostProcess)
  // Unknown code languages are left unhighlighted rather than throwing.
  .use(rehypeHighlight)
  .use(rehypeStringify);

export async function renderMarkdown(markdown: string): Promise<string> {
  const file = await processor.process(markdown);
  return String(file);
}
