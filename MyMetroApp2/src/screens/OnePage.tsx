import React from 'react';
import { View, Text, Button } from 'react-native';

export default function OnePage({ navigation }: any) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Welcome to OnePage</Text>
      <Button
        title="Login"
        onPress={() => navigation.navigate("LoginPage")}
      />
      <Button
        title="Chat"
        onPress={() => navigation.navigate("PlayGroundChatContact")}
      />
    </View>
  );
}