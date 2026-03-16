import AsyncStorage from "@react-native-async-storage/async-storage";

export const Storage = {
    storageSave : async (key,value) => {
        try {
            await AsyncStorage.setItem(key, value);
        } catch (error) {
            console.log("STORAGE ERROR:", error);
        }
    },
    storageGet : async (key) => {
        try {
            const userID = await AsyncStorage.getItem(key);

            if (userID !== null) {
            //console.log("Retrieved ID:", userID);
            return userID;
            }

            return null;
        } catch (error) {
            console.log("STORAGE ERROR:", error);
        }
    },
    storageRemove : async (key) => {
        try {
            await AsyncStorage.removeItem(key);
            console.log("Deleted:", key);
        } catch (error) {
            console.log("STORAGE ERROR:", error);
        }
    },
    storageRemoveAll : async () => {
        try {
            await AsyncStorage.clear();
            console.log("Deleted All");
        } catch (error) {
            console.log("STORAGE ERROR:", error);
        }
    }
};
