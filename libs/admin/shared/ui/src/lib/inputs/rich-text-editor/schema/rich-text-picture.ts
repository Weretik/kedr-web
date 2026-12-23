import { Image } from '@tiptap/extension-image';

/** A media library picture put into a text; the backend finds its address by `fileId`. */
export interface RichTextPicture {
  fileId: number;
  url: string;
  alt: string;
  width: number | null;
  height: number | null;
}

const fileIdAttribute = 'data-media-file-id';

/**
 * A picture of the media library. One without a library file id, such as a picture pasted from another site, is not
 * read, because the backend would remove it anyway.
 */
export const RichTextPictureNode = Image.extend({
  addAttributes() {
    return { ...this.parent?.(), [fileIdAttribute]: { default: null } };
  },
  parseHTML() {
    return [{ tag: `img[src][${fileIdAttribute}]` }];
  },
});

/** Editor content for `insertContent`. */
export const toRichTextPictureContent = (picture: RichTextPicture) => ({
  type: RichTextPictureNode.name,
  attrs: {
    alt: picture.alt,
    [fileIdAttribute]: String(picture.fileId),
    height: picture.height,
    src: picture.url,
    width: picture.width,
  },
});
