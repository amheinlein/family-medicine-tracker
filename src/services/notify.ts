import { Platform, Alert } from 'react-native';
import { ToastAndroid } from 'react-native';

export function notify(message: string) {
  if (Platform.OS === 'android') {
    ToastAndroid.show(message, ToastAndroid.SHORT);
  } else {
    // iOS/web fallback
    Alert.alert('', message);
  }
}
