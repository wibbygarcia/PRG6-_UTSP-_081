import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    SafeAreaView,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    StatusBar,
} from 'react-native';

const API = 'http://10.1.10.77:8080/api/farm';

export default function SapiScreen({ navigation }) {
    const [data, setData] = useState([]);

    const fetchData = () => {
        fetch(`${API}/jenis/1`)
            .then(res => res.json())
            .then(json => {
                const sorted = [...json].sort((a, b) => {
                    const nameA = (a.pemilikHewan || '').toLowerCase();
                    const nameB = (b.pemilikHewan || '').toLowerCase();
                    if (nameA < nameB) return -1;
                    if (nameA > nameB) return 1;
                    return 0;
                });
                setData(sorted);
            })
            .catch(err => console.log(err));
        };

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', fetchData);
        return unsubscribe;
    }, [navigation]);

    const renderItem = ({ item, index }) => (
        <TouchableOpacity
            style={styles.item}
            onPress={() =>
                navigation.navigate('DetailScreen', {
                    hewan: item,
                    onRefresh: fetchData,
                })
            }
        >
            <Text style={styles.index}>{index + 1}</Text>
            <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.pemilikHewan}</Text>
                <Text style={styles.sub}>{item.kandangHewan}</Text>
                <Text style={styles.sub}>Rp {item.hargaHewan?.toLocaleString()}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#fff" />

            <View style={styles.headerBar}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.backArrow}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Farm Apps_081</Text>
            </View>

            <Text style={styles.categoryTitle}>Category - Sapi</Text>

            <FlatList
                data={data}
                keyExtractor={item => item.idHewan.toString()}
                renderItem={renderItem}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={<Text style={styles.empty}>Belum ada data Sapi</Text>}
            />

            <View style={styles.infoBox}>
                <Text style={styles.infoText}>
                    Sapi sort by <Text style={styles.bold}>pemilikHewan</Text> asc.
                </Text>
                <Text style={styles.infoText}>
                    Domba sort by <Text style={styles.bold}>kandangHewan</Text> asc.
                </Text>
                <Text style={styles.infoText}>
                    Kambing sort by <Text style={styles.bold}>hargaHewan</Text> desc.
                </Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },

    headerBar: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },

    backArrow: { fontSize: 22, marginRight: 12, color: '#333' },

    headerTitle: { fontSize: 16, fontWeight: 'bold' },

    categoryTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 4,
        color: '#3b82f6',
    },

    content: { paddingHorizontal: 16, paddingBottom: 10, flexGrow: 1 },

    item: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderColor: '#eee',
    },

    index: {
        fontSize: 16,
        fontWeight: 'bold',
        marginRight: 14,
        width: 30,
        color: '#999',
    },

    name: { fontSize: 14, fontWeight: 'bold', color: '#333' },
    sub: { fontSize: 12, color: '#888', marginTop: 2 },

    empty: { textAlign: 'center', color: '#aaa', marginTop: 40 },

    infoBox: {
        padding: 12,
        backgroundColor: '#f1f5f9',
        margin: 12,
        borderRadius: 8,
    },

    infoText: { fontSize: 12, color: '#555', marginBottom: 2 },
    bold: { fontWeight: 'bold' },
});
