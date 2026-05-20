import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ScrollView,
} from 'react-native';

const BASE_URL = 'http://10.1.10.77:8080/api/farm';

export default function DetailScreen({ navigation, route }) {
    const { hewan, onRefresh } = route.params || {};

    const [pemilikHewan, setPemilikHewan] = useState(hewan?.pemilikHewan || '');
    const [jenisHewan, setJenisHewan] = useState(hewan?.jenisHewan || '');
    const [kandangHewan, setKandangHewan] = useState(hewan?.kandangHewan || '');
    const [beratHewan, setBeratHewan] = useState(hewan?.beratHewan?.toString() || '');
    const [hargaHewan, setHargaHewan] = useState(hewan?.hargaHewan?.toString() || '');


    useEffect(() => {
        const berat = parseInt(beratHewan);
            if (!berat || !jenisHewan) {
                setHargaHewan('');
                return;
            }
            let harga = 0;
            if (jenisHewan === '1') harga = berat * 10000;    
            else if (jenisHewan === '2') harga = berat * 7500; 
            else if (jenisHewan === '3') harga = berat * 6000;  
            setHargaHewan(harga.toString());
    }, [jenisHewan, beratHewan]);

    const handleCreate = () => {
        if (!pemilikHewan || !jenisHewan || !kandangHewan || !beratHewan) {
            Alert.alert('Error', 'Semua field wajib diisi!');
            return;
        }

        const body = {
            pemilikHewan,
            jenisHewan,
            kandangHewan,
            beratHewan: parseInt(beratHewan),
        };

        fetch(`${BASE_URL}/create`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        })
            .then(res => res.json())
            .then(() => {
                Alert.alert('Sukses', 'Data berhasil ditambahkan!');
                if (onRefresh) onRefresh();
                navigation.goBack();
            })
            .catch(() => Alert.alert('Error', 'Gagal menambahkan data.'));
    };

    const handleDelete = async () => {
        if (!hewan?.idHewan) {
            Alert.alert('Error', 'Tidak ada data untuk dihapus.');
            return;
        }

        try {
            const response = await fetch(`${BASE_URL}/${hewan.idHewan}`, {
                method: 'DELETE',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) throw new Error('Delete gagal');

            Alert.alert('Sukses', 'Data berhasil dihapus!');
            if (onRefresh) onRefresh();
            navigation.goBack();
        } catch (err) {
            Alert.alert('Error', 'Gagal menghapus data.');
        }
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.headerBar}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.backArrow}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Farm Apps_081</Text>
            </View>

            <View style={styles.form}>
                {hewan?.idHewan && (
                    <>
                        <Text style={styles.label}>Id</Text>
                        <TextInput
                            style={styles.input}
                            value={hewan.idHewan.toString()}
                            editable={false}
                        />
                    </>
                )}

                <Text style={styles.label}>Pemilik</Text>
                <TextInput
                    style={styles.input}
                    value={pemilikHewan}
                    onChangeText={setPemilikHewan}
                    placeholder="Nama Pemilik"
                />

                <Text style={styles.label}>Jenis Hewan</Text>
                <TextInput
                    style={styles.input}
                    value={jenisHewan}
                    onChangeText={setJenisHewan}
                    placeholder="1=Sapi, 2=Domba, 3=Kambing"
                    keyboardType="numeric"
                />

                <Text style={styles.label}>Kandang</Text>
                <TextInput
                    style={styles.input}
                    value={kandangHewan}
                    onChangeText={setKandangHewan}
                    placeholder="Nama Kandang (solo, jakarta)"
                />

                <Text style={styles.label}>Berat</Text>
                <TextInput
                    style={styles.input}
                    value={beratHewan}
                    onChangeText={setBeratHewan}
                    placeholder="Berat (kg)"
                    keyboardType="numeric"
                />

                <Text style={styles.label}>Harga Rp</Text>
                <TextInput
                    style={styles.input}
                    value={hargaHewan}
                    placeholder="Auto-calculated"
                    editable={false}
                />

                <View style={styles.buttonRow}>
                    {!hewan?.idHewan && (
                        <TouchableOpacity style={styles.addBtn} onPress={handleCreate}>
                            <Text style={styles.addBtnText}>+ Add Data</Text>
                        </TouchableOpacity>
                    )}

                    {hewan?.idHewan && (
                        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
                            <Text style={styles.deleteBtnText}>Delete</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        </ScrollView>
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

    form: { padding: 16 },

    label: { fontWeight: 'bold', marginBottom: 4, marginTop: 12, color: '#333' },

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
        marginTop: 24,
        gap: 12,
    },

    addBtn: {
        flex: 1,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#3b82f6',
        padding: 12,
        borderRadius: 6,
        alignItems: 'center',
    },

    addBtnText: { color: '#3b82f6', fontWeight: 'bold' },

    deleteBtn: {
        flex: 1,
        backgroundColor: '#ef4444',
        padding: 12,
        borderRadius: 6,
        alignItems: 'center',
    },

    deleteBtnText: { color: '#fff', fontWeight: 'bold' },
});
