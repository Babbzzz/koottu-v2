import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, BalooChettan2_500Medium, BalooChettan2_600SemiBold, BalooChettan2_700Bold } from '@expo-google-fonts/baloo-chettan-2';
import { Shell } from './src/Shell';
import { C } from './src/theme/tokens';

// Only the three Baloo weights the accents use; reading text is the phone's own font.
export default function App() {
  const [loaded] = useFonts({ BalooChettan2_500Medium, BalooChettan2_600SemiBold, BalooChettan2_700Bold });
  if (!loaded) return <View style={{ flex: 1, backgroundColor: C.canvas }} />;
  return <SafeAreaProvider><StatusBar style="dark" /><Shell /></SafeAreaProvider>;
}
