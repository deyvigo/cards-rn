import { Caprasimo_400Regular } from '@expo-google-fonts/caprasimo'
import {
  Figtree_400Regular,
  Figtree_500Medium,
  Figtree_600SemiBold,
  Figtree_700Bold,
} from '@expo-google-fonts/figtree'
import { useMigrations } from 'drizzle-orm/expo-sqlite/migrator'
import { useFonts } from 'expo-font'
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { useEffect } from 'react'
import { useColorScheme } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider } from 'react-native-safe-area-context'

import { ThemedText } from '@/components/themed-text'
import { CardContextProvider } from '@/context/card-context'
import { PortalProvider } from '@/context/portal-context'
import { db } from '@/db/client'
import migrations from '@/drizzle/migrations'

SplashScreen.preventAutoHideAsync()

export default function RootLayout() {
  const { success, error } = useMigrations(db, migrations)
  const [fontsLoaded] = useFonts({
    Caprasimo_400Regular,
    Figtree_400Regular,
    Figtree_500Medium,
    Figtree_600SemiBold,
    Figtree_700Bold,
  })
  const colorScheme = useColorScheme()

  useEffect(() => {
    if ((success || error) && fontsLoaded) {
      SplashScreen.hideAsync()
    }
  }, [success, error, fontsLoaded])

  if (error) {
    return <ThemedText>Error al migrar la base de datos</ThemedText>
  }

  if (!success || !fontsLoaded) {
    return null
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <CardContextProvider>
          <PortalProvider>
            <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
              <Stack screenOptions={{ headerShown: false }} />
            </ThemeProvider>
          </PortalProvider>
        </CardContextProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}
