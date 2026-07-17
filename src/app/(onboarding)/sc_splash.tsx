import { ThemedView } from "@/components/themed-view";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function SplashScreen() {
    return (
        <ThemedView>
            <SafeAreaView>
                <Text>
                    Welcome to Track My Vechile Application
                </Text>
            </SafeAreaView>
        </ThemedView>
    );
}