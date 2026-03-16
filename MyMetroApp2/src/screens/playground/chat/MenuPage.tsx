import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  TextInput,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import BottomNav from "../../../components/BottomNav";
export default function ContactPage({ navigation }: any) {
  const [activeTab, setActiveTab] = useState("Inbox");
  const [activeNav, setActiveNav] = useState("Menu");
  useEffect(() => {
    setActiveNav("Menu");
  }, []);
  return (
    <View style={styles.container}>
      <View>
        <View style={styles.headerContainer}>
          <Text style={styles.header}>Menu</Text>
        </View>
      </View>
      {/* CONTENT */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingBottom: 80 }}
      >
        {/* PROFILE */}
        <View style={styles.profileContainer}>
          <Image
            source={{
              uri: "http://192.168.1.7:8004/storage/profile/profile-pic-1.jpg",
            }}
            style={styles.profileImage}
          />
          <Text style={styles.profileName}>Gee Manalaotao</Text>
        </View>

        {/* SETTINGS */}
        <TouchableOpacity style={styles.menuItem}>
          <Icon name="settings" size={24} color="#333" />
          <Text style={styles.menuText}>Settings</Text>
        </TouchableOpacity>
        {/* SETTINGS */}
        <TouchableOpacity style={styles.menuItem}>
          <Icon name="settings" size={24} color="#333" />
          <Text style={styles.menuText}>Settings</Text>
        </TouchableOpacity>

        {/* MESSAGE REQUEST */}
        <TouchableOpacity style={styles.menuItem}>
          <Icon name="mail" size={24} color="#333" />
          <Text style={styles.menuText}>Message Requests</Text>
        </TouchableOpacity>
        {/* LOGOUT */}
        <TouchableOpacity style={styles.logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
      <BottomNav navigation={navigation} activeNav={activeNav} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 20,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
  },
  content: {
    padding: 20,
    marginBottom: 20,
  },
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },

  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },

  profileName: {
    fontSize: 16,
    fontWeight: "600",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
  },

  menuText: {
    fontSize: 16,
    marginLeft: 15,
  },
  logout: {
    marginTop: 40,
  },

  logoutText: {
    color: "red",
    fontSize: 16,
  },
});
