# React Native Chat App with Laravel API

A fully functional **real-time chat application** using **React Native** for the frontend and **Laravel** as the backend API.  
Supports:

- Sending and receiving **text messages**
- Sending **images and file attachments**
- Message **status indicators**: sending, sent, delivered, read
- Auto-scroll to latest messages
- Clean and responsive UI similar to Messenger

## Tech Stack

- **Frontend:** React Native, React Hooks, FlatList
- **Backend:** Laravel API, MySQL
- **Extras:** UUID for message IDs, Vector Icons for message status, Image/File Picker for attachments

## Features

1. **Real-time chat** (polling or socket-based can be implemented)
2. **Message status indicators** (`sending`, `sent`, `delivered`, `read`)
3. **Multiple attachments** support (images, files)
4. **Auto-scroll** to latest message
5. **Long-press actions** on messages (e.g., delete, forward)

## Installation

1. Clone the repo  
   ```bash
   git clone https://github.com/your-username/react-native-chat-app.git