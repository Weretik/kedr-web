import { useEditor } from '@tiptap/react';
import { useEffect, useMemo } from 'react';

import { createRichTextExtensions } from '../schema/rich-text-extensions';

import type { RichTextFeatures } from '../schema/rich-text-extensions';

interface RichTextEditorOptions extends RichTextFeatures {
  value: string;
  readOnly: boolean;
  labelId: string;
  onChange?: (html: string) => void;
}

/** A Tiptap editor that follows outside value and read-only changes without reporting them back. */
export function useRichTextEditor({
  allowPictures,
  allowQuotes,
  labelId,
  onChange,
  readOnly,
  value,
}: RichTextEditorOptions) {
  // The kinds of text do not change while an editor is open; a stable list keeps Tiptap from resetting itself.
  const extensions = useMemo(
    () => createRichTextExtensions({ allowPictures, allowQuotes }),
    [allowPictures, allowQuotes],
  );
  const editor = useEditor({
    content: value,
    editable: !readOnly,
    editorProps: {
      attributes: { 'aria-labelledby': labelId, 'aria-multiline': 'true', role: 'textbox' },
    },
    extensions,
    immediatelyRender: true,
    onUpdate: ({ editor: current }) => onChange?.(current.getHTML()),
  });

  useEffect(() => {
    // Outside changes (reset, saved value) replace the content without reporting a change back.
    if (editor && editor.getHTML() !== value)
      editor.commands.setContent(value, { emitUpdate: false });
  }, [editor, value]);

  useEffect(() => {
    // Switching edit mode is not a content change, so it is not reported.
    editor?.setEditable(!readOnly, false);
  }, [editor, readOnly]);

  return editor;
}
