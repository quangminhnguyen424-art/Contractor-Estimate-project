// Picking a file of site notes on the web: a photo of the notepad or a PDF. Phones use the photo picker.
export type SiteNote = { kind: 'image'; uri: string } | { kind: 'pdf'; uri: string; name: string; base64: string };

const MAX_BYTES = 6_000_000;

/** Whether a picked file can be site notes, and as what. */
export function noteKind(type: string, name: string): 'image' | 'pdf' | null {
  if (type === 'application/pdf' || /\.pdf$/i.test(name)) return 'pdf';
  if (/^image\/(jpeg|png|webp|heic|heif)$/i.test(type) || /\.(jpe?g|png|webp|heic)$/i.test(name)) return 'image';
  return null;
}

export const noteTooBig = (bytes: number) => bytes > MAX_BYTES;

/** Opens the browser's file picker. Resolves with nothing when the contractor closes it. */
export function pickNoteFile(): Promise<{ notes: SiteNote[]; tooBig: boolean }> {
  return new Promise((resolve) => {
    if (typeof document === 'undefined') return resolve({ notes: [], tooBig: false });
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/pdf,image/*';
    input.multiple = true;
    input.onchange = async () => {
      const notes: SiteNote[] = [];
      let tooBig = false;
      for (const f of Array.from(input.files ?? [])) {
        const kind = noteKind(f.type, f.name);
        if (!kind) continue;
        if (noteTooBig(f.size)) { tooBig = true; continue; }
        if (kind === 'image') { notes.push({ kind, uri: URL.createObjectURL(f) }); continue; }
        const dataUrl = await new Promise<string>((ok) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = () => ok(''); r.readAsDataURL(f); });
        const base64 = dataUrl.split(',')[1] ?? '';
        if (base64) notes.push({ kind, uri: `pdf:${f.name}:${f.size}`, name: f.name, base64 });
      }
      resolve({ notes, tooBig });
    };
    input.oncancel = () => resolve({ notes: [], tooBig: false });
    input.click();
  });
}
