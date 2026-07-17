import { Stack } from "expo-router";

export default function OnBoardingLayout() {
    return (
        <Stack>
            <Stack.Screen
                name="sc_splash"
                options={{
                    headerShown: false
                }}
            />

        </Stack>
    );
}