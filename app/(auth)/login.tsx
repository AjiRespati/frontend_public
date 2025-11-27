import React, { useState } from "react";
import { View } from "react-native";
import { TextInput, Button, Text } from "react-native-paper";
import { useLogin } from "../../src/hooks/useAuth";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const loginMutation = useLogin();

  const onSubmit = () => loginMutation.mutate({ email, password });

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 24 }}>
      <Text variant="headlineMedium" style={{ marginBottom: 16 }}>
        Aji Respati POS
      </Text>

      <TextInput label="Email" value={email} onChangeText={setEmail} style={{ marginBottom: 8 }} />
      <TextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ marginBottom: 16 }}
      />

      <Button mode="contained" onPress={onSubmit} loading={loginMutation.isLoading}>
        Login
      </Button>

      {loginMutation.isError && (
        <Text style={{ color: "red", marginTop: 8 }}>
          Login failed: {(loginMutation.error as any)?.response?.data?.message}
        </Text>
      )}
    </View>
  );
}
