import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";

export default function BottomNav({ navigation, activeNav }: any) {

  const navItems = [
    { name: "Inbox", icon: "inbox", route: "PlayGroundChatContact" },
    { name: "Menu", icon: "menu", route: "PlayGroundMenuPage" },
    { name: "Notifications", icon: "notifications", route: "Notifications" },
  ];

  return (
    <View style={styles.bottomNav}>
      {navItems.map((item) => (
        <TouchableOpacity
          key={item.name}
          style={styles.navItem}
          onPress={() => navigation.navigate(item.route)}
        >
          <Icon
            name={item.icon}
            size={24}
            color={activeNav === item.name ? "#007AFF" : "#999"}
          />
          <Text
            style={{
              color: activeNav === item.name ? "#007AFF" : "#999",
              fontSize: 12,
            }}
          >
            {item.name}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
  },

  navItem: {
    alignItems: "center",
  },
});