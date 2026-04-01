import React, { useState } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Image 
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail } from 'lucide-react-native';

const LoginScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();

    const handleLogin = async () => {
        setLoading(true);
        setError('');
        try {
            await login(email, password);
        } catch (err) {
            setError('Authentication failure. Please verify credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.branding}>
                <View style={styles.logo}><Text style={styles.logoText}>W</Text></View>
                <Text style={styles.title}>Work@CGS</Text>
                <Text style={styles.subtitle}>Unified Workforce Management</Text>
            </View>

            <View style={styles.form}>
                <View style={styles.inputWrapper}>
                    <Mail size={20} color="#64748b" style={styles.icon}/>
                    <TextInput 
                        style={styles.input} placeholder="Corporate Email" placeholderTextColor="#64748b"
                        onChangeText={setEmail} value={email} autoCapitalize="none"
                    />
                </div>
                <View style={styles.inputWrapper}>
                    <Lock size={20} color="#64748b" style={styles.icon}/>
                    <TextInput 
                        style={styles.input} placeholder="Password" placeholderTextColor="#64748b" secureTextEntry
                        onChangeText={setPassword} value={password}
                    />
                </div>
                {error ? <Text style={styles.error}>{error}</Text> : null}

                <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
                    {loading ? <ActivityIndicator color="#fff"/> : <Text style={styles.buttonText}>Log in to Portal</Text>}
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0f172a', padding: 30, justifyContent: 'center' },
    branding: { alignItems: 'center', marginBottom: 50 },
    logo: { width: 80, height: 80, backgroundColor: '#3b82f6', borderRadius: 20, justifyContent: 'center', alignItems: 'center', elevation: 20 },
    logoText: { color: '#fff', fontSize: 40, fontWeight: '900' },
    title: { color: '#fff', fontSize: 32, fontWeight: '900', marginTop: 20, letterSpacing: -1 },
    subtitle: { color: '#64748b', fontSize: 14, fontWeight: '500', marginTop: 4 },
    form: { gap: 15 },
    inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1e293b', borderRadius: 15, paddingHorizontal: 15 },
    icon: { marginRight: 10 },
    input: { flex: 1, color: '#fff', paddingVertical: 18, fontSize: 16 },
    button: { backgroundColor: '#3b82f6', paddingVertical: 18, borderRadius: 15, alignItems: 'center', marginTop: 10, shadowColor: '#3b82f6', shadowOpacity: 0.3, elevation: 10 },
    buttonText: { color: '#fff', fontWeight: '800', fontSize: 16, textTransform: 'uppercase', letterSpacing: 1 },
    error: { color: '#ef4444', textAlign: 'center', fontWeight: 'bold', fontSize: 13 }
});

export default LoginScreen;
