import React from "react";
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Button,
  Alert,
} from "react-native";
import { Request } from "../../services/request";
import { Storage } from "../../storage/storage";
export default function RegisterPage({ navigation }: any) {
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [email, setEmail] = useState("common-user-02@gmail.com");
  const [password, setPassword] = useState("password123456");
  const [confirmPassword, setConfirmPassword] = useState("password123456");
  const handleRegister = async () => {
    setLoading(true);
    const params = {
      email: email,
      password: password,
    };
    try {
      console.log("Requesting Data..");
      Storage.storageRemoveAll();
      const res = await Request.register("/register", { params: params });
      setTimeout(() => {
        if(res.msgType == "success") {
          const token = String(res.data.token);
          Storage.storageSave("token",token)
          Alert.alert("Success", res.msg);
          navigation.navigate("ProfilePage")
        }else {
            Alert.alert("Invalid!", res.msg);
        }
        setLoading(false);
      }, 200);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>
      <View style={styles.form}>
        {/* Email */}
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              setEmailError("");
            }}
            style={[styles.input, emailError && { borderColor: "red" }]}
          />
          {emailError ? (
            <Text style={styles.errorText}>{emailError}</Text>
          ) : null}
        </View>
        {/* Password */}
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setPasswordError("");
            }}
            style={[styles.input, passwordError && { borderColor: "red" }]}
          />
          {passwordError ? (
            <Text style={styles.errorText}>{passwordError}</Text>
          ) : null}
        </View>
        <TextInput
          placeholder="Confirm Password"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          style={styles.input}
        />

        {/* Loading indicator */}
        {loading && (
          <ActivityIndicator
            size="small"
            color="#000"
            style={{ marginTop: 10 }}
          />
        )}
        {/* Button Register */}
        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.5 }]}
          disabled={loading}
          activeOpacity={0.6}
          onPress={handleRegister}
        >
          <Text style={styles.buttonText}>
            {loading ? "Signing Up..." : "Sign Up"}
          </Text>
        </TouchableOpacity>
        {/* Button Login */}
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate("LoginPage")}
        >
          <Text style={styles.secondaryButtonText}>Login</Text>
        </TouchableOpacity>
        {/* HOME */}
        <TouchableOpacity
          style={styles.homeButton}
          //onPress={handleHome}
          onPress={() => navigation.navigate("Home")}
        >
          <Text style={styles.homeButtonText}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
    padding: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 40,
  },

  form: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    elevation: 3,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  linkButton: {
    marginTop: 15,
    alignItems: "center",
  },

  linkText: {
    color: "#007BFF",
    fontSize: 14,
  },

  secondaryButton: {
    marginTop: 15,
    backgroundColor: "#eee",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  secondaryButtonText: {
    color: "#333",
    fontWeight: "600",
  },
  homeButton: {
    marginTop: 10,
    alignItems: "center",
  },

  homeButtonText: {
    color: "#666",
  },
  inputContainer: {
    marginBottom: 15,
  },

  errorText: {
    color: "red",
    fontSize: 12,
    marginTop: 5,
  },
});
