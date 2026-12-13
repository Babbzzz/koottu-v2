
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, BalooChettan2_400Regular, BalooChettan2_500Medium, BalooChettan2_600SemiBold, BalooChettan2_700Bold, BalooChettan2_800ExtraBold } from '@expo-google-fonts/baloo-chettan-2';
import { Shell } from './src/Shell';
import { C } from './src/theme/tokens';

export default function App() {
  const [loaded] = useFonts({ BalooChettan2_400Regular, BalooChettan2_500Medium, BalooChettan2_600SemiBold, BalooChettan2_700Bold, BalooChettan2_800ExtraBold });
  if (!loaded) return <View style={{ flex: 1, backgroundColor: C.canvas }} />;
  return <SafeAreaProvider><StatusBar style="dark" /><Shell /></SafeAreaProvider>;
}
