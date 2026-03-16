import React, { useState, useEffect,useRef } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialIcons";
import {uuId} from "../../../utils/uuid";
import { Request } from "../../../services/request";
const SCREEN_WIDTH = Dimensions.get("window").width;

export default function ChatAreaPage({ navigation }: any) {
  const route = useRoute();
  const { chatId } = route.params;
  const [userName, setUserName] = useState("");
  const [userAvatar, setUserAvatar] = useState("");
  const [messages, setMessages] = useState([]);
  const [messagStr, setMessagStr] = useState("");
  const [menuVisible, setMenuVisible] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
  const [selectedMessage, setSelectedMessage] = useState<any>(null);
  const flatListRef = useRef(null);

  useEffect(() => {
    setMessages([]);
    setUserName("");
    setUserAvatar("");
    initData();
  }, []);
  const initData = () => {
    setTimeout(async () => {
      setUserName("jay Jo");
      setUserAvatar(
        "http://192.168.1.7:8004/storage/profile/profile-pic-1.jpg"
      );
      const newMessage = [
            {
                id: uuId.generateUuid(),
                type: "sent",
                text: "Check this out!",
                images: ["https://picsum.photos/200/200"],
                time: "Thu 6:16 PM",
            },
            {
                id: uuId.generateUuid(),
                type: "received",
                text: "Wow nice!",
                images: [
                    "https://picsum.photos/201/200",
                    "https://picsum.photos/202/200",
                    "https://picsum.photos/203/200",
                ],
                time: "Thu 6:17 PM",
            },
            {
                id: uuId.generateUuid(),
                type: "sent",
                text: "Here are a few more.",
                images: [
                    "https://picsum.photos/204/200",
                    "https://picsum.photos/205/200",
                ],
                time: "now",
            },
            {
                id: uuId.generateUuid(),
                type: "received",
                text: "HAHAHAH",
                time: "now",
                status: "sent",
            },
        ];
        setMessages(newMessage);
    }, 1000);
  };
  

  const handleLongPress = (item: any, event: any) => {
    setSelectedMessage(item);
    const { pageX, pageY } = event.nativeEvent;
    setMenuPosition({ x: pageX, y: pageY });
    setMenuVisible(true);
  };

  const handleAction = (action: string) => {
    console.log(action, selectedMessage);
    setMenuVisible(false);
  };

  const handleSend = async () => {
    flatListRef.current?.scrollToEnd({ animated: true });
    const _uuId = uuId.generateUuid();
    const _messagStr = messagStr;
    setMessagStr("");
    const newMessage = {
        id: _uuId,
        type: "sent",
        text: _messagStr,
        time: "now",
        status: "sending",
    };
    setMessages(prev => [...prev, newMessage]);
    //fake send to controller
    await Request.post("/chat/send-message", {params : {
        message : _messagStr
    }}).then(res => {
        console.log("Message Sent!.")
        // setMessages(prevMessages =>
        //     prevMessages.map(item =>
        //         item.id === _uuId ? { ...item, status: "sent" } : item
        //     )
        // );
    }).catch(e => {
        // setMessages(prevMessages =>
        //     prevMessages.map(item =>
        //         item.id === _uuId ? { ...item, status: "error" } : item
        //     )
        // );
    });
    };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#fff" }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={90}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Icon name="arrow-back" size={28} color="#007AFF" />
        </TouchableOpacity>

        <View style={styles.headerInfo}>
          <Image
            source={{ uri: userAvatar || "https://via.placeholder.com/40" }}
            style={styles.avatar}
          />
          <Text style={styles.userName}>{userName || ""}</Text>
        </View>

        <TouchableOpacity style={styles.menuButton}>
          <Icon name="more-vert" size={28} color="#007AFF" />
        </TouchableOpacity>
      </View>

      {/* CHAT MESSAGES */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onLongPress={(e) => handleLongPress(item, e)}
            activeOpacity={0.7}
          >
            <View
              style={[
                styles.messageBubble,
                item.type === "sent"
                  ? styles.sentBubble
                  : styles.receivedBubble,
              ]}
            >
              {item.text ? (
                <Text
                  style={[
                    styles.messageText,
                    item.type === "sent"
                      ? styles.sentText
                      : styles.receivedText,
                  ]}
                >
                  {item.text}
                </Text>
              ) : null}

              {item.images && item.images.length > 0 && (
                <View style={styles.imagesContainer}>
                  {item.images.map((img, index) => (
                    <Image
                      key={index}
                      source={{ uri: img }}
                      style={[
                        styles.messageImage,
                        {
                          width: item.images.length === 1 ? 200 : 100,
                          height: item.images.length === 1 ? 200 : 100,
                        },
                      ]}
                    />
                  ))}
                </View>
              )}

              <View style={styles.timeRow}>
                <Text style={styles.messageTime}>{item.time}</Text>
                {item.status && (
                    <Icon
                        name={
                            item.status === "sending" ? "schedule" :
                            item.status === "sent" ? "check-circle" :
                            item.status === "delivered" ? "done-all" :
                            item.status === "failed" ? "error" :
                            "check-circle"
                        }
                        size={16}
                        color={
                            item.status === "delivered" ? "#4fc3f7" : "#999"
                        }
                        style={{ marginLeft: 4 }}
                    />
                )}
                
                </View>
            </View>
            
          </TouchableOpacity>
        )}
        onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: true })
        }
        onLayout={() =>
            flatListRef.current?.scrollToEnd({ animated: true })
        }
      />
        {isTyping && (<View style={styles.typingIndicator}>
          <Text style={{ fontStyle: "italic", color: "#555" }}>JayJo is typing...</Text>
        </View>)}
        
      {/* INPUT */}
      <View style={styles.inputContainer}>
        <TextInput
            style={styles.input}
            placeholder="Type a message..."
            placeholderTextColor="#999"
            value={messagStr}
            onChangeText={setMessagStr}
        />

        {/* Attachment button */}
        <TouchableOpacity
            style={styles.attachmentButton}
            //onPress={handleAttachment} // function para open file picker
        >
            <Icon name="attach-file" size={24} color="#555" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.sendButton} 
            onPress={handleSend}
        >
            <Text style={{ color: "#fff", fontWeight: "bold" }}>Send</Text>
        </TouchableOpacity>
        </View>
      {/* LONG PRESS FLAT MODAL */}
      {menuVisible && (
        <TouchableOpacity
          style={StyleSheet.absoluteFill}
          onPress={() => setMenuVisible(false)}
        />
      )}
      {menuVisible && (
        <View
          style={[
            styles.flatMenu,
            {
              top: menuPosition.y,
              left: Math.min(menuPosition.x - 80, SCREEN_WIDTH - 160),
            },
          ]}
        >
          <TouchableOpacity onPress={() => handleAction("Reply")}>
            <Text style={styles.flatMenuItem}>Reply</Text>
            <View style={{ height: 1, backgroundColor: "#eee" }} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleAction("Delete")}>
            <Text style={styles.flatMenuItem}>Delete</Text>
          </TouchableOpacity>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  typingIndicator: {
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
  },
  backButton: { padding: 5 },
  headerInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 5,
    flex: 1,
  },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 8 },
  userName: { fontWeight: "bold", fontSize: 16 },
  menuButton: { padding: 5 },
  messageBubble: {
    borderRadius: 10,
    padding: 10,        // spacing inside the bubble
    marginVertical: 5,
    maxWidth: "80%",
  },
  sentBubble: {
    backgroundColor: "#007AFF",
    alignSelf: "flex-end",
    borderTopRightRadius: 0,
  },
  receivedBubble: {
    backgroundColor: "#eee",
    alignSelf: "flex-start",
    borderTopLeftRadius: 0,
  },
  messageText: {
    fontSize: 16,
    marginBottom: 5,    // space between text and images/time
  },
  sentText: { color: "#fff" },
  receivedText: { color: "#000" },
  imagesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 5,    // space between images and time
    gap: 5,             // optional, spacing between multiple images
  },
  messageImage: {
    borderRadius: 8,
  },
  timeRow: {
  flexDirection: "row",       // para mag-side by side
  justifyContent: "flex-end", // align sa right ng bubble
  alignItems: "center",       // vertically center
  marginTop: 2,               // maliit na space mula sa text/images
},
messageTime: {
  fontSize: 12,
  color: "#666",
},
  inputContainer: {
  flexDirection: "row",
  alignItems: "center",
  padding: 10,
  borderTopWidth: 1,
  borderColor: "#eee",
},
input: {
  flex: 1,
  fontSize: 16,
  padding: 10,
  backgroundColor: "#f2f2f2",
  borderRadius: 25,
},
attachmentButton: {
  marginLeft: 8,
  marginRight: 4,
},
sendButton: {
  backgroundColor: "#4fc3f7",
  paddingVertical: 10,
  paddingHorizontal: 15,
  borderRadius: 25,
},
  flatMenu: {
    position: "absolute",
    width: 160,
    backgroundColor: "#fff", // solid background
    paddingVertical: 5,
    // borderWidth: 1,  <-- REMOVE
    // borderColor: '#ccc', <-- REMOVE
    borderRadius: 0, // optional, mas flat
    elevation: 0, // remove shadow for Android
    shadowOpacity: 0, // remove shadow for iOS
  },
  flatMenuItem: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    fontSize: 14,
    color: "#007AFF",
  },
});
