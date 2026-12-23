import StarterKit from '@tiptap/starter-kit';

import { RichTextPictureNode } from './rich-text-picture';

/** What a text keeps besides the common formatting; each only where its backend sanitizer keeps it. */
export interface RichTextFeatures {
  allowQuotes?: boolean;
  allowPictures?: boolean;
}

/**
 * Only what the backend sanitizers keep for category texts and articles: paragraphs, line breaks, bold, italic,
 * H2, H3, bulleted and numbered lists, and links. Site documents also keep quotes (`allowQuotes`), and model
 * descriptions keep pictures of the media library (`allowPictures`).
 */
export const createRichTextExtensions = ({
  allowPictures = false,
  allowQuotes = false,
}: RichTextFeatures = {}) => [
  StarterKit.configure({
    blockquote: allowQuotes ? {} : false,
    code: false,
    codeBlock: false,
    heading: { levels: [2, 3] },
    horizontalRule: false,
    link: {
      autolink: false,
      HTMLAttributes: { rel: null, target: null },
      openOnClick: false,
    },
    strike: false,
    underline: false,
  }),
  ...(allowPictures ? [RichTextPictureNode] : []),
];

/** http, https, or a site path starting with `/`, as the backend allows. */
export function validateLinkHref(value: string): string | undefined {
  const href = value.trim();
  if (!href) return 'Вкажіть адресу посилання.';
  if (/^https?:\/\/\S+$/i.test(href) || /^\/(?!\/)\S*$/.test(href)) return undefined;
  return 'Посилання має починатися з https://, http:// або / (сторінка сайту).';
}
