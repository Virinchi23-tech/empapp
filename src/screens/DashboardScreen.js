import React, { useState, useEffect } from 'react';
import { 
  View, Text, ScrollView, StyleSheet, TouchableOpacity, SafeAreaView, RefreshControl 
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { 
  Calendar, Clock, LogOut, Briefcase, Video, ChevronRight, User 
} from 'lucide-react-native';

const DashboardScreen = () => {
    const { user, logout } = useAuth();
    const [status, setStatus] = useState('Off-Duty');
    const [refreshing, setRefreshing] = useState(false);
    const [meetings, setMeetings] = useState([]);

    const fetchStatus = async () => {
        try {
            const { data } = await axios.get('http://10.0.2.2:5000/api/attendance/my');
            if (data.length > 0 && !data[0].checkOut) {
                setStatus('On-Duty');
            } else {
                setStatus('Off-Duty');
            }
        } catch (err) { console.log(err); }
    };

    const handleAttendance = async () => {
        const endpoint = status === 'Off-Duty' ? 'checkin' : 'checkout';
        try {
            await axios.post(`http://10.0.2.2:5000/api/attendance/${endpoint}`);
            fetchStatus();
        } catch (err) { alert('Operation failed'); }
    };

    useEffect(() => { fetchStatus(); }, []);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View style={styles.userSection}>
                    <View style={styles.avatar}><Text style={styles.avatarText}>{user?.name?.charAt(0)}</Text></View>
                    <View>
                        <Text style={styles.welcomeText}>Welcome,</Text>
                        <Text style={styles.nameText}>{user?.name}</Text>
                    </View>
                </View>
                <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
                    <LogOut size={20} color="#ef4444" />
                </TouchableOpacity>
            </View>

            <ScrollView 
                contentContainerStyle={styles.scroll}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={fetchStatus} tintColor="#fff"/>}
            >
                <View style={styles.statusCard}>
                    <View>
                        <Text style={styles.statusLabel}>Current Status</Text>
                        <Text style={[styles.statusValue, { color: status === 'On-Duty' ? '#22c55e' : '#f59e0b' }]}>{status}</Text>
                    </View>
                    <TouchableOpacity 
                        style={[styles.mainBtn, { backgroundColor: status === 'Off-Duty' ? '#3b82f6' : '#ef4444' }]} 
                        onPress={handleAttendance}
                    >
                        <Clock size={20} color="#fff" />
                        <Text style={styles.mainBtnText}>{status === 'Off-Duty' ? 'Check In' : 'Check Out'}</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Employee Toolkit</Text>
                    <View style={styles.grid}>
                        <TouchableOpacity style={styles.tool}>
                            <Briefcase size={24} color="#3b82f6" />
                            <Text style={styles.toolLabel}>Projects</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.tool}>
                            <Calendar size={24} color="#a855f7" />
                            <Text style={styles.toolLabel}>Leaves</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.tool}>
                            <Video size={24} color="#22c55e" />
                            <Text style={styles.toolLabel}>Meetings</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.tool}>
                            <User size={24} color="#f59e0b" />
                            <Text style={styles.toolLabel}>Profile</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={[styles.section, { marginBottom: 30 }]}>
                    <Text style={styles.sectionTitle}>Upcoming Sessions</Text>
                    <View style={styles.meetingCard}>
                        <View style={styles.meetingInfo}>
                             <Text style={styles.meetingTitle}>Q2 Strategic Planning</Text>
                             <Text style={styles.meetingTime}>Starts in 15 mins • 10:00 AM</Text>
                        </View>
                        <TouchableOpacity style={styles.joinBtn}>
                             <Text style={styles.joinBtnText}>Join</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.footer}>
                     <Text style={styles.footerText}>Secure Terminal ID: 5e609c4a</Text>
                     <Text style={styles.footerText}>Powered by Work@CGS Node Instance</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0f172a' },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 25, borderBottomWidth: 1, borderBottomColor: '#1e293b' },
    userSection: { flexDirection: 'row', alignItems: 'center', gap: 15 },
    avatar: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: '#1e293b', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#3b82f655' },
    avatarText: { color: '#3b82f6', fontSize: 18, fontWeight: '900' },
    welcomeText: { color: '#64748b', fontSize: 13, fontWeight: '500' },
    nameText: { color: '#fff', fontSize: 17, fontWeight: '800', letterSpacing: -0.5 },
    logoutBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#ef444411', justifyContent: 'center', alignItems: 'center' },
    scroll: { padding: 25 },
    statusCard: { backgroundColor: '#1e293b', padding: 25, borderRadius: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30, elevation: 5 },
    statusLabel: { color: '#64748b', fontSize: 12, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1 },
    statusValue: { fontSize: 24, fontWeight: '900', marginTop: 2 },
    mainBtn: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 12 },
    mainBtnText: { color: '#fff', fontWeight: '900', fontSize: 14, textTransform: 'uppercase' },
    section: { marginTop: 10 },
    sectionTitle: { color: '#fff', fontSize: 18, fontWeight: '900', marginBottom: 20, letterSpacing: -0.5, borderLeftWidth: 3, borderLeftColor: '#3b82f6', paddingLeft: 10 },
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 15 },
    tool: { width: '47%', backgroundColor: '#1e293b', padding: 20, borderRadius: 20, alignItems: 'center', justifyContent: 'center', gap: 10, borderBottomWidth: 2, borderBottomColor: '#ffffff08' },
    toolLabel: { color: '#fff', fontWeight: '800', fontSize: 13 },
    meetingCard: { backgroundColor: '#1e293b', padding: 20, borderRadius: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderLeftWidth: 4, borderLeftColor: '#22c55e' },
    meetingTitle: { color: '#fff', fontSize: 16, fontWeight: '800' },
    meetingTime: { color: '#64748b', fontSize: 12, fontWeight: '500', marginTop: 4 },
    joinBtn: { backgroundColor: '#22c55e', paddingHorizontal: 18, paddingVertical: 8, borderRadius: 10 },
    joinBtnText: { color: '#fff', fontWeight: '900', fontSize: 12, textTransform: 'uppercase' },
    footer: { alignItems: 'center', marginTop: 20, opacity: 0.3 },
    footerText: { color: '#64748b', fontSize: 10, fontWeight: '600', marginBottom: 4 }
});

export default DashboardScreen;
