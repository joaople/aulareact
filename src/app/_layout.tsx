import {AuthProvider} from "../contexts/authContext"
import {Stack} from "expo-router"

export default function Layout() {
    return (
        <AuthProvider>
            <Stack>
                <Stack.Screen name="(protected)/index" options={{ headerShown: false }} />
                <Stack.Screen name="signin" options={{ title: "Entrar" }} />
            </Stack>
        </AuthProvider>
    )
}