import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
    const [copos, setCopos] = useState(0);

    const adicionarCopo = () => {
        setCopos(copos + 1);
    };

    const removerCopo = () => {
        if (copos > 0) {
            setCopos(copos - 1);
        }
    };

    const resetar = () => {
        setCopos(0);
    };

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.titulo}>Hidratação</Text>

                <Text style={styles.numero}>{copos}</Text>

                <Text style={styles.subtitulo}>ML de água consumidos no dia de hoje</Text>

                <View style={styles.botoesContainer}>
                    <TouchableOpacity style={[styles.botao, styles.remover]} onPress={removerCopo}>
                        <Text style={styles.textoBotao}>-1 ML</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.botao, styles.resetar]} onPress={resetar}>
                        <Text style={styles.textoBotao}>Resetar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.botao, styles.adicionar]}
                        onPress={adicionarCopo}>
                        <Text style={styles.textoBotao}>+1 ML</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <StatusBar style="light" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#4da6ff',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },

    card: {
        width: '100%',
        maxWidth: 380,
        backgroundColor: '#ffffff',
        borderRadius: 30,
        padding: 25,
        alignItems: 'center',
        elevation: 10,
    },

    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1b4f72',
    },

    numero: {
        fontSize: 90,
        fontWeight: 'bold',
        color: '#3498db',
        marginVertical: 15,
    },

    subtitulo: {
        fontSize: 16,
        color: '#555',
        marginBottom: 25,
        textAlign: 'center',
    },

    botoesContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 15,
        width: '100%',
    },

    botao: {
        width: 90,
        height: 60,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },

    textoBotao: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },

    adicionar: {
        backgroundColor: '#2ecc71',
    },

    remover: {
        backgroundColor: '#e74c3c',
    },

    resetar: {
        backgroundColor: '#f39c12',
    },

    textoBotao: {
        color: '#fff',
        fontWeight: 'bold',
    },
});
