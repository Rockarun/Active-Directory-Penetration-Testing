import { visit } from 'unist-util-visit';

const TYPES = {
  NOTE: { className: 'callout-note', label: 'Note' },
  TIP: { className: 'callout-tip', label: 'Tip' },
  WARNING: { className: 'callout-warning', label: 'Warning' },
};

/**
 * Converts blockquotes of the form:
 *   > [!NOTE]
 *   > Some text
 * into styled callout <div> blocks. Works with plain Markdown, no MDX required.
 */
export default function remarkCallouts() {
  return (tree) => {
    visit(tree, 'blockquote', (node) => {
      const firstChild = node.children?.[0];
      if (!firstChild || firstChild.type !== 'paragraph') return;

      const firstText = firstChild.children?.[0];
      if (!firstText || firstText.type !== 'text') return;

      const match = firstText.value.match(/^\[!(NOTE|TIP|WARNING)\]\s*/);
      if (!match) return;

      const type = TYPES[match[1]];
      firstText.value = firstText.value.replace(match[0], '');
      if (firstText.value === '') {
        firstChild.children.shift();
      }

      node.data = node.data || {};
      node.data.hName = 'div';
      node.data.hProperties = { className: ['callout', type.className] };

      node.children.unshift({
        type: 'paragraph',
        data: {
          hName: 'span',
          hProperties: { className: ['callout-title'] },
        },
        children: [{ type: 'text', value: type.label }],
      });
    });
  };
}
