// components/SignupScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { useSQLiteContext } from 'expo-sqlite';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function SignupScreen({ navigation }) {
  const db = useSQLiteContext();
  
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [birthday, setBirthday] = useState(null); // Initially null for placeholder
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validatePassword = (password) => {
    const hasNumber = /\d/.test(password);
    const validLength = password.length >= 6 && password.length <= 20;
    return { hasNumber, validLength };
  };

  const formatDate = (date) => {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const year = date.getFullYear();
    return `${month}/${day}/${year}`;
  };

  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) setBirthday(selectedDate);
  };

  const handleSignup = async () => {
    if (!fullName || !email || !password || !confirmPassword || !birthday) {
      return Alert.alert('Error', 'Please fill in all fields');
    }

    const nameParts = fullName.trim().split(' ');
    if (nameParts.length < 2) {
      return Alert.alert('Error', 'Please enter your full name (First and Last name)');
    }

    if (!validateEmail(email)) {
      return Alert.alert('Invalid Email', 'Please enter a valid email address');
    }

    const { hasNumber, validLength } = validatePassword(password);
    if (!validLength) {
      return Alert.alert('Invalid Password', 'Password must be between 6-20 characters long');
    }
    if (!hasNumber) {
      return Alert.alert('Invalid Password', 'Password must contain at least one number');
    }

    if (password !== confirmPassword) {
      return Alert.alert('Password Mismatch', 'Passwords do not match. Please try again.');
    }

    try {
      const existingUser = await db.getAllAsync(
        'SELECT * FROM users WHERE email = ?',
        [email.toLowerCase()]
      );
      if (existingUser.length > 0) {
        return Alert.alert('Error', 'This email is already registered!');
      }

      const firstName = nameParts[0];
      const lastName = nameParts.slice(1).join(' ');

      await db.runAsync(
        `INSERT INTO users (firstName, lastName, email, password, birthday, profilePicture) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [firstName, lastName, email.toLowerCase(), password, formatDate(birthday), '']
      );

      Alert.alert('Success', 'Account created successfully! 🎉', [
        { text: 'OK', onPress: () => navigation.navigate('Login') }
      ]);
    } catch (err) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
      console.error(err);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <LinearGradient
        colors={['#1e3c72', '#2a5298']}
        style={styles.gradient}
      >
        <ScrollView contentContainerStyle={styles.container}>

          {/* Icon on top */}
          <View style={styles.iconContainer}>
            <MaterialIcons name="person-add" size={100} color="#fff" />
          </View>

          <View style={styles.card}>
            <Text style={styles.title}>Create Your Account</Text>
            <Text style={styles.subtitle}>Sign up to start your journey</Text>

            {/* Full Name */}
            <TextInput
              placeholder="Full Name"
              value={fullName}
              onChangeText={setFullName}
              style={styles.input}
              placeholderTextColor="#555"
            />

            {/* Birthday */}
            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={[styles.dateText, !birthday && { color: '#999' }]}>
                {birthday ? formatDate(birthday) : 'Birth Date'}
              </Text>
              <MaterialIcons name="calendar-today" size={24} color="#333" />
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={birthday || new Date()}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={handleDateChange}
                maximumDate={new Date()}
              />
            )}

            {/* Email */}
            <TextInput
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
              placeholderTextColor="#555"
            />

            {/* Password */}
            <View style={styles.passwordContainer}>
              <TextInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                style={styles.passwordInput}
                placeholderTextColor="#555"
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
              >
                <MaterialIcons
                  name={showPassword ? "visibility" : "visibility-off"}
                  size={24}
                  color="#333"
                />
              </TouchableOpacity>
            </View>

            {/* Confirm Password */}
            <View style={styles.passwordContainer}>
              <TextInput
                placeholder="Confirm Password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
                style={styles.passwordInput}
                placeholderTextColor="#555"
              />
              <TouchableOpacity
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                style={styles.eyeButton}
              >
                <MaterialIcons
                  name={showConfirmPassword ? "visibility" : "visibility-off"}
                  size={24}
                  color="#333"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={handleSignup}>
              <LinearGradient
                colors={['#4facfe', '#00f2fe']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.signupButton}
              >
                <Text style={styles.signupButtonText}>Sign Up</Text>
              </LinearGradient>
            </TouchableOpacity>

            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.loginLink}>Log In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: {
    flexGrow: 1,
    padding: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    borderRadius: 25,
    padding: 25,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginBottom: 15,
  },
  input: {
    width: '100%',
    height: 55,
    borderRadius: 15,
    paddingHorizontal: 20,
    marginBottom: 15,
    backgroundColor: 'rgba(0,0,0,0.05)',
    fontSize: 16,
    color: '#333',
  },
  dateButton: {
    width: '100%',
    height: 55,
    borderRadius: 15,
    backgroundColor: 'rgba(0,0,0,0.05)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  dateText: { fontSize: 16, color: '#333' },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 55,
    borderRadius: 15,
    backgroundColor: 'rgba(0,0,0,0.05)',
    paddingHorizontal: 10,
    marginBottom: 15,
  },
  passwordInput: { flex: 1, fontSize: 16, color: '#333' },
  eyeButton: { paddingLeft: 10 },
  signupButton: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 15,
  },
  signupButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  loginContainer: { flexDirection: 'row', justifyContent: 'center', marginTop: 10 },
  loginText: { fontSize: 14, color: '#555' },
  loginLink: { fontSize: 14, color: '#4facfe', fontWeight: 'bold' },
});
