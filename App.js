import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  
  const handleLogin = () => {
  setMessage('');
    
    // Simple validation logic
    if (username.trim().length === 0 || password.trim().length === 0) {
      setMessage("❌ Please enter both username and password.");
    } else if (username === "admin" && password === "1234") {
      setMessage("✅ Login successful! Welcome back!");
    } else {
      setMessage("❌ Invalid credentials. Try again.");
    }
  };

  // Determine message style based on content
  const getMessageStyle = () => {
    if (message.includes('✅')) {
      return [styles.message, styles.successMessage];
    } else if (message.includes('❌')) {
      return [styles.message, styles.errorMessage];
    }
    return styles.message;
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      
      <Text style={styles.title}>Welcome</Text>
      <Text style={styles.subtitle}>Please log in to continue</Text>
      
    
      <TextInput
        style={styles.input}
        placeholder="Username"
        placeholderTextColor="#999"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
        autoCorrect={false}
      />
      
   
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#999"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
        autoCapitalize="none"
        autoCorrect={false}
      />
      
   
      <View style={styles.buttonContainer}>
        <Button
          title="Login"
          onPress={handleLogin}
          color="#007AFF"
        />
      </View>
      
      {message ? (
        <Text style={getMessageStyle()}>{message}</Text>
      ) : null}
      
      <Text style={styles.instructions}>
        💡 Try: username "admin" and password "1234"
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(165, 159, 159, 1)',
    marginBottom: 40,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    maxWidth: 300,
    height: 50,
    borderColor: 'grey',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginVertical: 8,
    backgroundColor: 'white',
    fontSize: 16,
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 300,
    marginTop: 20,
    marginBottom: 20,
    borderRadius: 8,
    overflow: 'hidden',
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 15,
    paddingHorizontal: 20,
    fontWeight: '500',
  },
})