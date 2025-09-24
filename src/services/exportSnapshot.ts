import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { Platform } from 'react-native';
import * as Clipboard from 'expo-clipboard';

export async function exportSnapshot(snapshot: unknown): Promise<string> {
  const json = JSON.stringify(snapshot, null, 2);
  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `family-meds-snapshot-${ts}.json`;

  if (Platform.OS === 'web') {
    // Trigger a download in the browser
    const blob = new Blob([json], { type: 'application/json', lastModified: Date.now() } as any);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    return filename;
  }

  // Native: write to cache and share
  const fs: any = FileSystem;
  const path = (fs.cacheDirectory ?? fs.documentDirectory) + filename;
  await FileSystem.writeAsStringAsync(path, json, { encoding: 'utf8' });

  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(path, { mimeType: 'application/json', dialogTitle: 'Export snapshot' });
  } else {
    // Fallback: copy to clipboard
    await Clipboard.setStringAsync(json);
  }

  return path;
}
