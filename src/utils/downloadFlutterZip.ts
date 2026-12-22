import JSZip from 'jszip';
import { FLUTTER_PROJECT_FILES } from '../data/flutterProject';

export async function downloadFlutterProjectZip(): Promise<void> {
  const zip = new JSZip();
  const rootFolder = zip.folder('mini_chat');

  if (!rootFolder) {
    throw new Error('Could not create zip folder.');
  }

  for (const file of FLUTTER_PROJECT_FILES) {
    rootFolder.file(file.path, file.content);
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'mini_chat_source.zip';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
