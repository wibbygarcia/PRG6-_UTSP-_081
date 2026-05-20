import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const VALID_USERNAME = 'wibby';
const VALID_PASSWORD = '123';

export default function LoginScreen({ navigation }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        if (username === VALID_USERNAME && password === VALID_PASSWORD) {
            try {
                await AsyncStorage.setItem('isLoggedIn', 'true');
                await AsyncStorage.setItem('username', username);
                navigation.replace('DashboardScreen');
            } catch (e) {
                Alert.alert('Error', 'Gagal menyimpan sesi login.');
            }
        } else {
            Alert.alert('Gagal', 'Username atau Password salah!');
        }
    };



    const handleClear = () => {
        setUsername('');
        setPassword('');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Farm Apps_081</Text>

            <Text style={styles.label}>Username</Text>
            <TextInput
                style={styles.input}
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />

            <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
                    <Text style={styles.loginBtnText}>Login</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.clearBtn} onPress={handleClear}>
                    <Text style={styles.clearBtnText}>Clear</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.infoBox}>
                <Text style={styles.infoTitle}>Information</Text>
                <Text style={styles.infoText}>
                    *All login user will be static and hard coded*{'\n'}
                    *use the AsyncStorage to keep user data*
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 24,
        justifyContent: 'center',
    },

    title: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 30,
        color: '#333',
    },

    label: {
        fontWeight: 'bold',
        marginBottom: 4,
        marginTop: 14,
        color: '#333',
    },

    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 6,
        padding: 10,
        fontSize: 14,
        backgroundColor: '#fafafa',
    },

    buttonRow: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 24,
    },

    loginBtn: {
        flex: 1,
        backgroundColor: '#3b82f6',
        padding: 12,
        borderRadius: 6,
        alignItems: 'center',
    },

    loginBtnText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 15,
    },

    clearBtn: {
        flex: 1,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 12,
        borderRadius: 6,
        alignItems: 'center',
    },

    clearBtnText: {
        color: '#555',
        fontWeight: 'bold',
        fontSize: 15,
    },

    infoBox: {
        marginTop: 30,
        padding: 12,
        backgroundColor: '#f1f5f9',
        borderRadius: 8,
    },

    infoTitle: {
        fontWeight: 'bold',
        marginBottom: 4,
        color: '#333',
    },

    infoText: {
        fontSize: 12,
        color: '#666',
        lineHeight: 18,
    },
});
