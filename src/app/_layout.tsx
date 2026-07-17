import { AnimatedSplashOverlay } from "@/components/animated-icon";
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { useColorScheme } from "react-native";

export default function RoutLayout() {
    const colorScheme = useColorScheme();
    return (
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
            <AnimatedSplashOverlay />

            <Stack>
                
                <Stack.Screen
                    name="(home)"
                    options={{
                        title: 'Login',
                        headerBackTitle: 'Home',
                        headerTintColor: '#208AEF',
                    }}
                />
                <Stack.Screen
                    name="(onboarding)"
                    options={{
                        headerShown: false
                    }}
                />
                <Stack.Screen
                    name="auth/login/sc_login"
                    options={{
                        title: 'Login',
                        headerBackTitle: 'Home',
                        headerTintColor: '#208AEF',
                    }}
                />
            </Stack>

        </ThemeProvider>
    );
}