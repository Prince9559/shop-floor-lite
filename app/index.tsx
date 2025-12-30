import { View, TextInput, Button } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { useAuthStore } from "./store/authStore";

export default function Login() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"OPERATOR" | "SUPERVISOR">("OPERATOR");
  const login = useAuthStore((s) => s.login);
  const router = useRouter();

  const handleLogin = async () => {
    await login(email, role);
    router.replace(role === "OPERATOR" ? "/dashboard" : "/alerts");
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />
      <Button title="Login as Operator" onPress={() => setRole("OPERATOR")} />
      <Button title="Login as Supervisor" onPress={() => setRole("SUPERVISOR")} />
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}
