import { DrawerParamList } from "@/navigation/DrawNavigator";
import Ionicons from "@react-native-vector-icons/ionicons";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Cupom } from "../cupom/CuponsScreen";
import { DivulgacaoEvento } from "../divulgacao_evento/DivulgacaoEventosScreen";
import { Espectador } from "../espectador/EspectadoresScreen";
import { Evento } from "../evento/EventosScreen";
import { Venda } from "../venda/VendasScreen";


type Props = DrawerScreenProps<DrawerParamList, "Ingresso">

const COR_APP = 'rgb(67, 88, 207)'
const COR_APP_SEC = 'rgba(0, 0, 255, 0.151)'

export type Ingresso = {
    id: number,
    espectador: number,
    evento_divulgado: number,
    cupom_aplicado: number | null,
    venda: number,
    preco_final: string,
    validado: boolean
}

const IngressosScreen = ({navigation}: Props) => {

    const [ingresso, setIngresso] = useState<Ingresso[]>([])
    const [espectador, setEspectador] = useState<Espectador[]>([])
    const [divulgacao_evento, setDivulgacaoEvento] = useState<DivulgacaoEvento[]>([])
    const [venda, setVenda] = useState<Venda[]>([])
    const [cupom, setCupom] = useState<Cupom[]>([])
    const [evento, setEvento] = useState<Evento[]>([])
    const [carregamento, setCarregamento] = useState(true)

    const fetchDados = async() => {
        setCarregamento(true)
        const [resIngresso, resEspectador, resDivulgacaoEvento, resVenda, resCupom, resEvento] = await Promise.all([
            fetch('http://localhost:8000/ingresso/', { cache: 'no-store'}),
            fetch('http://localhost:8000/espectador/', { cache: 'no-store'}),
            fetch('http://localhost:8000/divulgacao_evento/', { cache: 'no-store'}),
            fetch('http://localhost:8000/venda/', { cache: 'no-store'}),
            fetch('http://localhost:8000/cupom/', { cache: 'no-store'}),
            fetch('http://localhost:8000/evento/', { cache: 'no-store'})
        ])
        const dataIngresso = await resIngresso.json()
        const dataEspectador = await resEspectador.json()
        const dataDivulgacaoEvento = await resDivulgacaoEvento.json()
        const dataVenda = await resVenda.json()
        const dataCupom = await resCupom.json()
        const dataEvento = await resEvento.json()
        setIngresso(dataIngresso)
        setEspectador(dataEspectador)
        setDivulgacaoEvento(dataDivulgacaoEvento)
        setVenda(dataVenda)
        setCupom(dataCupom)
        setEvento(dataEvento)
        setCarregamento(false)
    }
    
    useFocusEffect(
        useCallback(() => {
            fetchDados()
        }, [])
    )

    const handleDelete = async (id: number) => {
        const res = await fetch(`http://localhost:8000/ingresso/${id}/`, {
            method: 'DELETE',
        })
        setIngresso(prev => prev.filter(ingresso => ingresso.id !== id))
    }

    //converter ID do espectador para nome
    const getNomeEspectador = (id:number) => {
        const encontrado = espectador.find((e) => e.id === id)
        return encontrado ? encontrado.nome : `Espectador #${id}`
    }
    
    //converter ID do evento para nome
    const getNomeEvento = (id:number) => {
        const encontrado = evento.find((ev) => ev.id === id)
        return encontrado ? encontrado.nome : `Evento #${id}`
    }
    

    //converter ID do divulgacao_evento para nome
    const getNomeEventoDivulgado = (id:number) => {
        const encontrado = divulgacao_evento.find((d) => d.id === id)
        if (!encontrado) return `Evento Divulgado #${id}`
        return `ID: #${encontrado.id} -  Evento: ${getNomeEvento(encontrado.evento)} - Preço base: R$${encontrado.preco_base} - Data: ${encontrado.data}`
    }

    //converter ID do cupom para nome
    const getNomeCupom = (id:number | null) => { {/*Null se ingresso não tiver cupom*/}
        if(!id) return 'Nenhum'
        const encontrado = cupom.find((c) => c.id === id)
        if (!encontrado) return `Cupom #${id}`
        return `ID: #${encontrado.id} -  Porcentagem: ${encontrado.porcentagem_desconto}% - Data Vencimento: ${encontrado.data_vencimento}`
    }

    //converter ID do venda para nome
    const getNomeVenda = (id:number) => {
        const encontrado = venda.find((v) => v.id === id)
        if (!encontrado) return `Venda #${id}`
        return `ID: #${encontrado.id} -  Pagador: ${getNomeEspectador(encontrado.pagador)} - Preço: R$${encontrado.preco_total}`
    }

    

    const renderItem = ({item}: {item: Ingresso}) => (
        <View style={styles.card}>

            {/*Botoes card*/}
            <View style={styles.cardBotoes}>
                <TouchableOpacity
                    style={styles.editButton}
                    onPress={() => navigation.navigate("EditarIngresso", {ingresso: item})}
                >
                    <Text style={styles.buttonText}>Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDelete(item.id)}
                >
                    <Text style={styles.buttonText}>Deletar</Text>
                </TouchableOpacity>
            </View>


            {/*Linha tracejada*/}
            <View style={styles.containerCabecalho}>
                <Text style={styles.nome}>INGRESSO : #{item.id}</Text>
            </View>

            {/*ID*/}
            <Text style={styles.campoTexto}>
                <Text style={styles.label}> ID: </Text>
                {item.id}
            </Text>

            {/*Espectador*/}
            <Text style={styles.campoTexto}>
                <Text style={styles.label}> Espectador: </Text>
                {getNomeEspectador(item.espectador)}
            </Text>

            {/*Evento divulgado*/}
            <Text style={styles.campoTexto}>
                <Text style={styles.label}> Evento Divulgado: </Text>
                {getNomeEventoDivulgado(item.evento_divulgado)}
            </Text>

            {/*Cupom*/} 
            <Text style={styles.campoTexto}>
                <Text style={styles.label}> Cupom: </Text>
                {getNomeCupom(item.cupom_aplicado)}
            </Text>

            {/*Venda*/} 
            <Text style={styles.campoTexto}>
                <Text style={styles.label}> Venda: </Text>
                {getNomeVenda(item.venda)}
            </Text>

            {/*Preço final*/} 
            <Text style={styles.campoTexto}>
                <Text style={styles.label}> Preço Final: </Text>
                R${item.preco_final}
            </Text>

            {/*Validado*/} 
            <Text style={styles.campoTexto}>
                <Text style={styles.label}> Validado: </Text>
                {item.validado ? "Sim" : "Não"}
            </Text>
        </View>
    )

    return (
        <View style={styles.container}>

            {/*Adicionar o background image*/}
            <Image
                source={require('@/assets/images/bg_padrao.jpg')}
                style={[StyleSheet.absoluteFill, styles.bgImage]}
                resizeMode="cover"
            />
            
            <Text style={styles.titulo}>Ingressos</Text>
            {carregamento ? (
                <ActivityIndicator size="large" color={COR_APP}/>
            ) : (
                <FlatList
                    data={ingresso}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={renderItem}
                    contentContainerStyle = {{paddingBottom: 110}}
                />
            )}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('CriarIngresso')}
            >
                <Ionicons name="add" size={28} color="#fff"/>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f7f7f7',
        paddingHorizontal: 16,
        paddingTop: 12
    },
    bgImage: {
        width: '100%',
        height: '100%'
    },
    titulo: {
        textAlign: 'center',
        fontSize: 40,
        fontWeight: "900",
        color: '#111',
        marginBottom: 16,
        textShadowColor: 'gray',
        textShadowOffset: { width: 0, height: 4},
        textShadowRadius: 2
    },
    card: {
        backgroundColor: COR_APP_SEC,
        borderColor: COR_APP,
        padding: 12,
        borderRadius: 14,
        borderWidth: 3,
        marginBottom: 16,
    },
    containerCabecalho: {
        borderBottomWidth: 3,
        borderBottomColor: COR_APP,
        borderStyle: 'dashed',
        paddingBottom: 6,
        marginBottom: 8
    },
    nome: {
        fontSize: 22,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        color: '#111'
    },
    campoTexto: {
        fontSize: 14,
        color: "#111",
        marginBottom: 4,
        flexShrink: 1
    },
    label: {
        fontWeight: 'bold',
        fontSize: 14,
        color: "#111"
    },
    cardBotoes: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 8,
        marginBottom: 4
    },
    editButton: {
        backgroundColor: 'rgba(255, 230, 0, 0.9)',
        borderWidth: 1,
        borderColor: '#444',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 10,
    },
    buttonText: {
        color: '#111',
        fontWeight: 'bold',
        fontSize: 13
    },
    deleteButton: {
        backgroundColor: 'rgba(255,0,0, 0.85)',
        borderWidth: 1,
        borderColor: '#444',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 10,
    },
    listaEventos: {
        marginTop: 4,
        paddingLeft: 14
    },
    itemEvento: {
        fontSize: 14,
        color: '#111',
        marginBottom: 2
    },
    fab: {
        position: 'absolute',
        alignSelf: 'center',
        bottom: 20,
        width: 72,
        height: 72,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 36,
        borderWidth: 1,
        borderColor: 'rgb(56,56,56)',
        backgroundColor: 'rgb(2, 109, 25)',
        elevation: 4
    }
})

export default IngressosScreen