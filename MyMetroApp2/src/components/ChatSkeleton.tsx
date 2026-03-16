import React from "react";
import { View, StyleSheet } from "react-native";
import LinearGradient from "react-native-linear-gradient";

export default function ChatSkeleton() {
  return (
    <View style={styles.container}>
      {[...Array(5)].map((_, i) => (
        <View key={i} style={styles.bubbleContainer}>
          <LinearGradient
            colors={["#eee", "#ddd", "#eee"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.bubble}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  bubbleContainer: {
    marginBottom: 12,
    alignItems: "flex-start",
  },
  bubble: {
    width: "100%",
    height: 25,
    borderRadius: 4,
  },
});