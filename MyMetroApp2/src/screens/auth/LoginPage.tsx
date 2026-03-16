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

export default function LoginPage({ navigation }: any) {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("common-user-02@gmail.comxxx");
  const [password, setPassword] = useState("password123456");

  const handleLogin = async () => {
    const params = {
      email: email,
      password: password,
    };

    try {
      setLoading(true);
      const res = await Request.login("/login", { params: params });
      setTimeout(() => {
        if(res.msgType == "success") {
          Storage.storageRemoveAll();
          const token = String(res.data.token);
          Storage.storageSave("token",token)
          Alert.alert("Success", res.msg);
          navigation.navigate("ProfilePage")
        }else {
          if(res.data.error == "password") {
            Alert.alert("Invalid", res.msg);
          }
          else {
            Alert.alert("Invalid", res.msg);
          }
          
        }
        setLoading(false);
      }, 200);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
    
    // try {
    //   console.log("Requesting Data..");
    //   const res = await post("/login", { params: params });

    //   setTimeout(() => {
    //     console.log(res.data);
    //   }, 200);
    // } catch (error) {
    //   console.log(error);
    // }
    // setLoading(true);
    // setTimeout(async () => {
    //   await Storage.storageRemoveAll();
    //   await Storage.storageSave("userIds","armando-123");
    //   setLoading(false);
    //   navigation.navigate("ProfilePage")
    // }, 2000);
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <View style={styles.form}>
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
        />

        <TextInput
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
        />
        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.5 }]}
          disabled={loading}
          activeOpacity={0.6}
          onPress={handleLogin}
        >
          <Text style={styles.buttonText}>
            {loading ? "Logging in..." : "Sign In"}
          </Text>
        </TouchableOpacity>
        {/* Loading indicator */}
        {loading && (
          <ActivityIndicator
            size="small"
            color="#000"
            style={{ marginTop: 10 }}
          />
        )}

        {/* FORGOT PASSWORD */}
        <TouchableOpacity
          style={styles.linkButton}
          onPress={() => navigation.navigate("ForgotPasswordPage")}
          //onPress={handleForgotPassword}
        >
          <Text style={styles.linkText}>Forgot Password?</Text>
        </TouchableOpacity>

        {/* REGISTER */}
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate("RegisterPage")}
          //onPress={handleRegister}
        >
          <Text style={styles.secondaryButtonText}>Register</Text>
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
});
