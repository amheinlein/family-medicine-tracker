import { Platform, Alert } from 'react-native';

export function confirmAsync(title: string, message: string): Promise<boolean> {
  return new Promise((resolve) => {
    if (Platform.OS === 'web') {
      // Web: use the browser confirm dialog
      const ok = window.confirm(`${title}\n\n${message}`);
      resolve(ok);
      return;
    }
    // iOS/Android: native Alert with buttons
    Alert.alert(title, message, [
      { text: 'Cancel', style: 'cancel', onPress: () => resolve(false) },
      { text: 'OK', style: 'destructive', onPress: () => resolve(true) },
    ]);
  });
}
