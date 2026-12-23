import { getCollection, type CollectionEntry } from 'astro:content';
import sharp from 'sharp';
import source from '@/content/photos.yaml?raw';

export type Photo = CollectionEntry<'photos'>;

const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* Astro returns entries sorted by id, so the order is read back from the file. */
const position = (id: string) => {
  const match = new RegExp(`^\\s*-?\\s*id:\\s*["']?${escape(id)}["']?\\s*$`, 'm').exec(source);
  return match ? match.index : Number.MAX_SAFE_INTEGER;
};

/** Every visible photograph, in the order `photos.yaml` lists them. */
export const getPhotos = async () =>
  (await getCollection('photos')).filter((photo) => !photo.data.hidden).sort((a, b) => position(a.id) - position(b.id));

/**
 * A gradient of the photograph's own top, middle and bottom colours, shown
 * while it loads. Undefined if the file cannot be read, which leaves `--tile`.
 */
export const getPlaceholder = async (photo: Photo) => {
  // Astro sets `fsPath` on imported images but leaves it out of the type.
  const { fsPath } = photo.data.src as ImageMetadata & { fsPath?: string };
  if (!fsPath) return undefined;
  try {
    const pixels = await sharp(fsPath)
      .resize(1, 3, { fit: 'fill' })
      .removeAlpha()
      .toColourspace('srgb')
      .raw()
      .toBuffer();
    const stops = [0, 3, 6].map(
      (at) =>
        `#${pixels
          .subarray(at, at + 3)
          .toString('hex')
          .padEnd(6, '0')}`,
    );
    return `linear-gradient(${stops.join(', ')})`;
  } catch {
    return undefined;
  }
};
