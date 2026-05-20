import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'http://10.1.10.77:8080/api/farm';

export default function DashboardScreen({ navigation }) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [username, setUsername] = useState('');

    const fetchData = () => {
        setLoading(true);
        fetch(BASE_URL)
            .then(res => res.json())
            .then(json => { setData(json); setLoading(false); })
            .catch(() => setLoading(false));
    };

    const loadUsername = async () => {
        const name = await AsyncStorage.getItem('username');
        setUsername(name || '');
    };

    useFocusEffect(
        useCallback(() => {
            fetchData();
            loadUsername();
        }, [])
    );

    const totalHewan = data.length;
    const totalHarga = data.reduce((sum, item) => sum + (item.hargaHewan || 0), 0);
    const totalSapi = data.filter(h => h.jenisHewan === '1').length;
    const totalDomba = data.filter(h => h.jenisHewan === '2').length;
    const totalKambing = data.filter(h => h.jenisHewan === '3').length;
    const jenisTerbanyak = 
    totalSapi >= totalDomba && totalSapi >= totalKambing ? `Sapi` :
    totalDomba >= totalSapi && totalDomba >= totalKambing ? `Domba` :
    `Kambing`;

    const hargaTermahal = data.length > 0 
        ? Math.max(...data.map(h => h.hargaHewan || 0)) 
        : 0;

    const renderItem = ({ item, index }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('DetailScreen', {
                hewan: item,
                onRefresh: fetchData,
            })}
        >
            <Text style={styles.number}>{index + 1}</Text>
            <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.pemilikHewan}</Text>
                <Text style={styles.kandang}>{item.kandangHewan}</Text>
                <Text style={styles.harga}>Rp {item.hargaHewan?.toLocaleString()}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Farm Apps_081</Text>
            <Text>------------------------------------------------------------------------------------------</Text>

            <Text style={styles.sectionTitle}>Dashboard</Text>
            <View style={styles.summaryRow}>
                <View style={[styles.summaryCard, { backgroundColor: '#51A9FF' }]}>
                    <Text style={styles.summaryNum}>{totalHewan} Ekor</Text>
                    <Text style={styles.summaryLabel}>Total Hewan</Text>
                </View>
                <View style={[styles.summaryCard, { backgroundColor: '#FE9276' }]}>
                    <Text style={styles.summaryNum}>Rp {totalHarga.toLocaleString()}</Text>
                    <Text style={styles.summaryLabel}>Total Harga</Text>
                </View>
            </View>
            <View style={styles.summaryRow}>
                <View style={[styles.summaryCard, { backgroundColor: '#FE9276' }]}>
                    <Text style={styles.summaryNum}>{jenisTerbanyak}</Text>
                    <Text style={styles.summaryLabel}>Jenis Terbanyak</Text>
                </View>
                <View style={[styles.summaryCard, { backgroundColor: '#51A9FF' }]}>
                    <Text style={styles.summaryNum}>Rp {hargaTermahal.toLocaleString()}</Text>
                    <Text style={styles.summaryLabel}>Harga Termahal</Text>
                </View>
            </View>

            <Text style={styles.sectionTitle}>Feature</Text>
            <View style={styles.featureRow}>
                <TouchableOpacity
                    style={styles.featureBtn}
                    onPress={() => navigation.navigate('SapiScreen')}
                >
                    <Text style={styles.featureText}>Sapi</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.featureBtn}
                    onPress={() => navigation.navigate('DombaScreen')}
                >
                    <Text style={styles.featureText}>Domba</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.featureBtn}
                    onPress={() => navigation.navigate('KambingScreen')}
                >
                    <Text style={styles.featureText}>Kambing</Text>
                </TouchableOpacity>
            </View>

            <Text style={styles.sectionTitle}>Form Data</Text>
            <TouchableOpacity
                style={styles.addBtn}
                onPress={() => navigation.navigate('DetailScreen', {
                    hewan: null,
                    onRefresh: fetchData,
                })}
            >
                <Text style={styles.addBtnText}>+ Add Data</Text>
            </TouchableOpacity>


            {/* {loading ? (
                <ActivityIndicator size="large" color="#3b82f6" style={{ marginTop: 20 }} />
            ) : (
                <FlatList
                    data={data}
                    keyExtractor={item => item.idHewan.toString()}
                    renderItem={renderItem}
                    ListEmptyComponent={<Text style={styles.empty}>Belum ada data</Text>}
                />
            )} */}

            <Text style={styles.sectionTitle}>Color Paletes</Text>
            <View style={styles.paletteRow}>
                <View style={[styles.palette, { backgroundColor: '#51A9FF' }]}>
                    <Text style={styles.paletteText}>#51A9FF</Text>
                </View>
                <View style={[styles.palette, { backgroundColor: '#FE9276' }]}>
                    <Text style={styles.paletteText}>#FE9276</Text>
                </View>
                <View style={[styles.palette, { backgroundColor: '#CAEEFB' }]}>
                    <Text style={styles.paletteText}>#CAEEFB</Text>
                </View>
            </View>

            <Text style={styles.welcome}>Welcome {username}!</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff', padding: 16 },

    sectionTitle: {
        fontSize: 15,
        fontWeight: 'bold',
        marginBottom: 8,
        marginTop: 16,
    },

    header: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 14,
        color: '#333',
    },

    summaryRow: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 12,
    },

    summaryCard: {
        flex: 1,
        borderRadius: 10,
        padding: 12,
        alignItems: 'center',
    },

    summaryNum: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },

    summaryLabel: {
        color: '#fff',
        fontSize: 12,
        marginTop: 2,
    },

    featureRow: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 12,
    },

    featureBtn: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 6,
        padding: 10,
        alignItems: 'center',
        backgroundColor: '#f9fafb',
    },

    featureText: {
        fontWeight: 'bold',
        color: '#444',
    },

    addBtn: {
        backgroundColor: '#CAEEFB',
        borderWidth: 1,
        borderColor: '#000',
        padding: 10,
        borderRadius: 6,
        alignItems: 'center',
        marginBottom: 12,
    },

    addBtnText: {
        color: '#000',
        fontWeight: 'bold',
    },

    paletteRow: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 12,
    },

    palette: {
        flex: 1,
        padding: 8,
        borderRadius: 6,
        alignItems: 'center',
    },

    paletteText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: 'bold',
    },

    card: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },

    number: {
        width: 30,
        fontWeight: 'bold',
        color: '#999',
        fontSize: 16,
    },

    name: { fontWeight: 'bold', fontSize: 14, color: '#333' },
    kandang: { fontSize: 12, color: '#888' },
    harga: { fontSize: 12, color: '#888' },

    empty: { textAlign: 'center', color: '#aaa', marginTop: 40 },

    welcome: {
        textAlign: 'center',
        fontStyle: 'italic',
        color: '#555',
        marginTop: 10,
        paddingBottom: 4,
    },
});
