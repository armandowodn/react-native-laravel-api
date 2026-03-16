import React, { useState,useEffect } from "react";
import { 
  View, Text, TextInput, Button, StyleSheet, 
  TouchableOpacity, ScrollView, Switch, Alert 
} from "react-native";
import { Picker } from "@react-native-picker/picker"; // dropdown
import DateTimePicker from "@react-native-community/datetimepicker";
import { Request } from "../../services/request";
import { Storage } from "../../storage/storage";
export default function ProfileScreen({ navigation }: any) {
  const [loading, setLoading] = useState(false);
  // Form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [bio, setBio] = useState("");
  const [gender, setGender] = useState("male");
  const [dob, setDob] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
        // This runs once after the component mounts
        initData();
    }, []);

    const initData = async () => {
        clearForm();
        await Request.get("/info/get-info").then(res => {
            const info = res;
            setFullName(info.fullName);
            setEmail(info.email);
            setBio(info.bio);
            setGender(info.gender);
            setNotifications(info.notifications == 1)
            setDob(new Date(info.dob))
        }).catch(e => {

        });
    }
    const clearForm = () => {
        setFullName("");
        setEmail("");
        setBio("");
        setGender("");
        setNotifications(false);
    }

  const handleSubmit = async () => {
    // simple validation
    if (!fullName || !email) {
      Alert.alert("Error", "Full Name and Email are required.");
      return;
    }
    setLoading(true);
    const params = {
            fullName : fullName,
            email : email,
            password : password,
            bio: bio,
            gender : gender,
            dob: formatDate(dob),
            notifications : notifications,
        };
    await Request.post("/info/save",{ params: params }).then(info => {
        setLoading(false);
        setPassword("");
        initData();
    }).catch(e => {
        setLoading(false);
    });
  };

  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
    };

    const handleLogout = () => {
            setTimeout(async () => {
                await Storage.storageRemoveAll();
                navigation.navigate("LoginPage")
            }, 200);
        }

  return (
    <View style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
            <Text style={styles.headerTitle}>Profile</Text>

            <TouchableOpacity 
                onPress={handleLogout}
            >
            <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
        </View>
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Save Profile</Text>

      <Text style={styles.label}>Full Name</Text>
      <TextInput
        style={styles.input}
        placeholder="John Doe"
        value={fullName}
        onChangeText={setFullName}
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="john@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>Password</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Text style={styles.label}>Bio</Text>
      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Tell us about yourself..."
        multiline
        numberOfLines={4}
        value={bio}
        onChangeText={setBio}
      />

      <Text style={styles.label}>Gender</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={gender}
          onValueChange={(itemValue) => setGender(itemValue)}
        >
          <Picker.Item label="Male" value="male" />
          <Picker.Item label="Female" value="female" />
          <Picker.Item label="Other" value="other" />
        </Picker>
      </View>

      <Text style={styles.label}>Date of Birth</Text>
      <TouchableOpacity 
        style={styles.dateButton} 
        onPress={() => setShowDatePicker(true)}
      >
        <Text>{dob.toDateString()}</Text>
      </TouchableOpacity>
      {showDatePicker && (
        <DateTimePicker
          value={dob}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) setDob(selectedDate);
          }}
        />
      )}

      <View style={styles.switchContainer}>
        <Text>Enable Notifications</Text>
        <Switch
          value={notifications}
          onValueChange={setNotifications}
        />
      </View>

      <TouchableOpacity 
        disabled={loading}
        style={[
            styles.submitButton,
            loading && styles.submitButtonDisabled
        ]} 
        onPress={handleSubmit}>
        <Text style={styles.submitButtonText}>Save Profile</Text>
      </TouchableOpacity>
    </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  label: {
    fontWeight: "600",
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    marginTop: 5,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginTop: 5,
  },
  dateButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginTop: 5,
    alignItems: "center",
  },
  switchContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
  },
  submitButton: {
    marginTop: 20,
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  submitButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
    submitButtonDisabled: {
    backgroundColor: "#999"
    },
    header: {
  height: 60,
  backgroundColor: "#007bff",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  paddingHorizontal: 20
},

headerTitle: {
  color: "#fff",
  fontSize: 18,
  fontWeight: "bold"
},

logoutText: {
  color: "#fff",
  fontSize: 16
}
});