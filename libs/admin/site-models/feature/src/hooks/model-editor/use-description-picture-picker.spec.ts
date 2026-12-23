import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useDescriptionPicturePicker } from './use-description-picture-picker';

const media = vi.hoisted(() => ({ onOpen: vi.fn(), onPicked: vi.fn() }));

vi.mock('@admin/media/data-access', () => ({
  useMediaPicker: (onPicked: (file: unknown) => void) => {
    media.onPicked.mockImplementation(onPicked);
    return { onOpen: media.onOpen };
  },
}));

describe('useDescriptionPicturePicker', () => {
  it('opens the library and hands the picked file to the editor, described by the model name', () => {
    const insert = vi.fn();
    const { result } = renderHook(() => useDescriptionPicturePicker('Завіса FLUSH'));

    act(() => result.current.pick(insert));
    expect(media.onOpen).toHaveBeenCalled();
    act(() => media.onPicked({ id: 20, url: 'https://cdn.test/a.webp', width: 800, height: 600 }));

    expect(insert).toHaveBeenCalledWith({
      alt: 'Завіса FLUSH',
      fileId: 20,
      height: 600,
      url: 'https://cdn.test/a.webp',
      width: 800,
    });
  });
});
