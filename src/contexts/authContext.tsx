import {createContext, useState, PropsWithChildren} from "react";

type AuthState= {
    isLoggedIn: boolean;
    login: () => void;
    logout: () => void;
}

export const AuthContext = createContext<AuthState>({} as AuthState)

export function AuthProvider({children}: PropsWithChildren) {
    const [isLoggedIn, setIsLoggedIn] = useState(false)

    function signin() {
        setIsLoggedIn(true)
    }

    function signout() {
        setIsLoggedIn(false)


    }

    return (
        <AuthContext.Provider value={{isLoggedIn, login: signin, logout: signout}}>
            {children}
        </AuthContext.Provider>

    )
}