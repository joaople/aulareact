import { Stack } from "expo-router";

const isloggedIn = false

export default function ProtectedLayout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: "Home/" }} />
        </Stack>       
    )
}