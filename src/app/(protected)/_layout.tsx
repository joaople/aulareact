import { Redirect, Stack} from "expo-router"

const isloggedIn = true

export default function ProtectedLayout() {

    if (!isloggedIn) {
        return <Redirect href="../signin" />
    }
    
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: "Home" }} />
        </Stack>
    )
}   