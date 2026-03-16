import React from 'react';
import { useState } from "react";
import { View, Text, Button,Alert } from 'react-native';

import axios from "axios";

export default function OnePage({ navigation }: any) {
  const [email, setEmail] = useState("");
  const handleLogin = async () => 
  {
    
    axios
      .get("http://192.168.1.7:8003/api/user")
      .then(response => {
        setEmail(response.data.message);
        Alert.alert("Success", "Successfully Saved");
      })
      .catch(error => {
        console.log(error);
      });
    
  }
  const handleReset = () => 
  {
    setEmail("");
  }
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{email}</Text>
      <Text>ProfileScreen</Text>
      <Button
        title={"Test Api"}
        onPress={handleLogin}
      />
      <Button
        title={"Rest"}
        onPress={handleReset}
      />
      <Button
        title="Go to Home"
        onPress={() => navigation.navigate("Home")}
      />
    </View>
  );
}