
import {
    createContext,
    useContext,
    useState,
    useEffect,
    type ReactNode,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { loginUser } from "../pages/login/service";

interface User {
    id: number;
    nome: string;
    email: string;
}

interface LoginResponse {
    success: boolean;
    message: string;
    status: number;
    token: string;
    user: User;
}

interface LoginData {
    email: string;
    password: string;
}

interface AuthContextData {
    user: User | null;
    token: string | null;
    loading: boolean;
    isDemo: boolean;
    authenticate: (token: string, user: User) => Promise<void>;
    login: (data: LoginData) => Promise<LoginResponse>;
    loginDemo: () => void;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextData | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [isDemo, setIsDemo] = useState(false);

    useEffect(() => {
        async function loadSession() {
            try {
                const storedUser = await AsyncStorage.getItem("user");
                const storedToken = await AsyncStorage.getItem("token");

                if (storedUser && storedToken) {
                    setUser(JSON.parse(storedUser));
                    setToken(storedToken);
                }
            } catch (error) {
                console.error("Erro ao recuperar sessão:", error);
                await AsyncStorage.multiRemove(["user", "token"]);
            } finally {
                setLoading(false);
            }
        }

        loadSession();
    }, []);

    async function login(data: LoginData): Promise<LoginResponse> {
        const response: LoginResponse = await loginUser(data);

        if (!response.success || !response.token || !response.user) {
            throw new Error(
                response.message || "Não foi possível realizar o login."
            );
        }

        await AsyncStorage.multiSet([
            ["token", response.token],
            ["user", JSON.stringify(response.user)],
        ]);

        setToken(response.token);
        setUser(response.user);
        setIsDemo(false);

        return response;
    }

    async function authenticate(token: string, user: User) {
        await AsyncStorage.multiSet([
            ["token", token],
            ["user", JSON.stringify(user)],
        ]);

        setToken(token);
        setUser(user);
        setIsDemo(false);
    }

    function loginDemo() {
        const demoUser: User = {
            id: 17,
            nome: "Usuário Demonstração",
            email: "demo@planejai.com",
        };

        setUser(demoUser);
        setToken(null);
        setIsDemo(true);
    }

    async function logout() {
        await AsyncStorage.multiRemove(["token", "user"]);

        setUser(null);
        setToken(null);
        setIsDemo(false);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                isDemo,
                authenticate,
                login,
                loginDemo,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth deve ser utilizado dentro de um AuthProvider."
        );
    }

    return context;
}
