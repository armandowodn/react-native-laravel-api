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
import ChatSkeleton from "../../../components/ChatSkeleton";
export default function ContactPage({ navigation }: any) {
  const [activeTab, setActiveTab] = useState("Inbox");
  const [activeNav, setActiveNav] = useState("Inbox");
  const [chats, setChats] = useState([]);
  const [activeUsers, setActiveUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadActive = () => {
    setActiveUsers([]);
    const newActive = [
    {
      id: 1,
      avatar: "http://192.168.1.7:8004/storage/profile/profile-pic-1.jpg",
    },
    {
      id: 2,
      avatar: "http://192.168.1.7:8004/storage/profile/profile-pic-2.jpg",
    },
    {
      id: 3,
      avatar: "http://192.168.1.7:8004/storage/profile/profile-pic-4.jpg",
    },
    {
      id: 4,
      avatar: "http://192.168.1.7:8004/storage/profile/profile-pic-4.jpg",
    },
    {
      id: 5,
      avatar: "http://192.168.1.7:8004/storage/profile/profile-pic-4.jpg",
    },
    {
      id: 6,
      avatar: "http://192.168.1.7:8004/storage/profile/profile-pic-4.jpg",
    },
    {
      id: 7,
      avatar: "http://192.168.1.7:8004/storage/profile/profile-pic-4.jpg",
    },
    {
      id: 8,
      avatar: "http://192.168.1.7:8004/storage/profile/profile-pic-4.jpg",
    },
    {
      id: 9,
      avatar: "http://192.168.1.7:8004/storage/profile/profile-pic-4.jpg",
    },
  ];
    setActiveUsers(newActive);
  }
  const loadInbox = () => {
    setLoading(true);
    setChats([]);
    setTimeout(() => {
      const newChats = [
        {
          id: 1,
          name: "JayJo",
          message: "Hey Dude, what are you doing right now?",
          time: "now",
          avatar: "http://192.168.1.7:8004/storage/profile/profile-pic-1.jpg",
        },
        {
          id: 2,
          name: "Vinny",
          message: "Hey Dude, what are you doing right now?",
          time: "Monday",
          avatar: "http://192.168.1.7:8004/storage/profile/profile-pic-2.jpg",
        },
        {
          id: 3,
          name: "Owen",
          message: "Hey Dude, what are you doing right now?",
          time: "2d",
          avatar: "http://192.168.1.7:8004/storage/profile/profile-pic-4.jpg",
        },
      ];
      setChats(newChats);
      setLoading(false);
    }, 500);
  };
  const loadArchive = () => {
    setLoading(true);
    setChats([]);
    setTimeout(() => {
      const newChats = [
        {
          id: 1,
          name: "JayJo",
          message: "Hey Dude, what are you doing right now?",
          time: "now",
          avatar: "http://192.168.1.7:8004/storage/profile/profile-pic-1.jpg",
        },
      ];
      setChats(newChats);
      setLoading(false);
    }, 500);
  };

  useEffect(() => {
    setActiveNav("Inbox");
    loadActive();
    loadInbox();
  }, []);
  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.header}>Contacts</Text>

        <TouchableOpacity
          style={styles.newMessageButton}
          //onPress={() => navigation.navigate('NewMessage')}
        >
          <Icon name="add-circle-outline" size={28} color="#007AFF" />
        </TouchableOpacity>
      </View>

      {/* SEARCH BAR */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search users..."
          placeholderTextColor="#999"
          //onChangeText={(text) => setSearchText(text)} // handle filtering if needed
          //value={searchText}
        />
      </View>

      {/* WHO'S ACTIVE */}
      <Text style={styles.sectionTitle}>Who's Active</Text>

      <View style={{ height: 75, marginBottom: 5 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 20, paddingRight: 10 }}
        >
          {activeUsers.map((user) => (
            <TouchableOpacity
              key={user.id}
              style={styles.activeUser}
              onPress={() =>
                navigation.navigate("PlayGroundChatAreaPage", {
                  chatId: user.id,
                })
              }
            >
              <View style={styles.avatarWrapper}>
                <Image
                  source={{ uri: user.avatar }}
                  style={styles.activeAvatar}
                />
                <View style={styles.onlineDot} />
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* INBOX */}
      {/* <Text style={styles.sectionTitle}>Inbox</Text> */}

      <View style={styles.tabsContainer}>
        {["Inbox", "Archive", "Group", "Unread"].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tabButton,
              activeTab === tab && styles.activeTabButton,
            ]}
            onPress={() => {
              setActiveTab(tab);
              if (tab == "Archive") {
                loadArchive();
              } else if (tab == "Inbox") {
                loadInbox();
              }
            }}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {loading ? (
        <ChatSkeleton />
      ) : (
        <View style={{ flex: 1 }}>
          <FlatList
            data={chats}
            initialNumToRender={10}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.chatItem}
                onPress={() =>
                  navigation.navigate("PlayGroundChatAreaPage", {
                    chatId: item.id,
                  })
                }
              >
                <Image source={{ uri: item.avatar }} style={styles.avatar} />
                <View style={styles.chatContent}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.message} numberOfLines={1}>
                    {item.message}
                  </Text>
                </View>
                <Text style={styles.time}>{item.time}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}

      <BottomNav navigation={navigation} activeNav={activeNav} />
    </View>
  );
}

const styles = StyleSheet.create({
  tabsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 20,
    marginBottom: 10,
  },

  tabButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },

  activeTabButton: {
    backgroundColor: "#007AFF", // active background color
  },

  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#555",
  },

  activeTabText: {
    color: "#fff",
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

  newMessageButton: {
    padding: 6,
    borderRadius: 20,
  },

  newMessageIcon: {
    width: 24,
    height: 24,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },

  searchInput: {
    height: 40,
    backgroundColor: "#f0f0f0",
    borderRadius: 20,
    paddingHorizontal: 15,
    fontSize: 14,
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 20,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    paddingHorizontal: 20,
    marginBottom: 10,
    marginTop: 10,
  },

  activeContainer: {
    paddingLeft: 20,
    marginBottom: 20,
  },

  activeUser: {
    marginRight: 15,
  },
  avatarWrapper: {
    position: "relative",
    width: 55,
    height: 55,
  },
  activeAvatar: {
    width: 55,
    height: 55,
    borderRadius: 30,
  },

  onlineDot: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#4CAF50",
    borderWidth: 2,
    borderColor: "#fff",
  },

  chatItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },

  chatContent: {
    flex: 1,
    marginLeft: 12,
  },

  name: {
    fontWeight: "bold",
    fontSize: 15,
  },

  message: {
    color: "#777",
    marginTop: 3,
  },

  time: {
    fontSize: 12,
    color: "#999",
  },
});
