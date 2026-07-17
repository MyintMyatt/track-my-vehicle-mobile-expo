import { ThemedView } from "@/components/themed-view";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen(){
    return(
        <ThemedView>
            <SafeAreaView>
                <Text>hello</Text>
            </SafeAreaView>
        </ThemedView>
    );
}