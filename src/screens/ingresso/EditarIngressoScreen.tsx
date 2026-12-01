import { DrawerParamList } from "@/navigation/DrawNavigator";
import { Picker } from "@expo/ui";
import Ionicons from "@react-native-vector-icons/ionicons";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Cupom } from "../cupom/CuponsScreen";
import { DivulgacaoEvento } from "../divulgacao_evento/DivulgacaoEventosScreen";
import { Espectador } from "../espectador/EspectadoresScreen";
import { Evento } from "../evento/EventosScreen";
import { Venda } from "../venda/VendasScreen";

type Props = DrawerScreenProps<DrawerParamList, "EditarIngresso">

const COR_ENTIDADE = 'rgb(67, 88, 207)'

const EditarIngressoScreen = ({navigation, route}: Props ) => {

    const {ingresso} = route.params

    const [espectador, setEspectador] = useState<Espectador[]>([])
    const [eventoDivulgado, setEventoDivulgado] = useState<DivulgacaoEvento[]>([])
    const [cupom, setCupom] = useState<Cupom[]>([])
    const [venda, setVenda] = useState<Venda[]>([])
    const [evento, setEvento] = useState<Evento[]>([])

    const [espectadorId, setEspectadorId] = useState(ingresso.espectador)
    const [eventoDivulgadoId, setEventoDivulgadoId] = useState(ingresso.evento_divulgado)
    const [cupomId, setCupomId] = useState(ingresso.cupom_aplicado ?? 0) //fallback para 0 para evitar bug no picker
    const [vendaId, setVendaId] = useState(ingresso.venda)
    const [validado, setValidado] = useState(ingresso.validado)
    
    const [saving, setSaving] = useState(false)
    const [erro, setErro] = useState('')

    const fetchForeigns = async() => {
        try{
            const [resEspectador, resDivulgacaoEvento, resVenda, resCupom, resEvento] = await Promise.all([
            fetch('http://localhost:8000/espectador/', { cache: 'no-store'}),
            fetch('http://localhost:8000/divulgacao_evento/', { cache: 'no-store'}),
            fetch('http://localhost:8000/venda/', { cache: 'no-store'}),
            fetch('http://localhost:8000/cupom/', { cache: 'no-store'}),
            fetch('http://localhost:8000/evento/', { cache: 'no-store'})
        ])
        const dataEspectador = await resEspectador.json()
        const dataDivulgacaoEvento = await resDivulgacaoEvento.json()
        const dataVenda = await resVenda.json()
        const dataCupom = await resCupom.json()
        const dataEvento = await resEvento.json()
        
        setEspectador(dataEspectador)
        setEventoDivulgado(dataDivulgacaoEvento)
        setVenda(dataVenda)
        setCupom(dataCupom ?? 0 )
        setEvento(dataEvento)

        }catch(e){
            setErro('Não foi possivel carregar as foreigns datas.')
        }
    }

    useFocusEffect(
        useCallback(() => {
            setEspectadorId(ingresso.espectador)
            setEventoDivulgadoId(ingresso.evento_divulgado)
            setCupomId(ingresso.cupom_aplicado)
            setVendaId(ingresso.venda)
            setValidado(ingresso.validado)
            setErro('')
            fetchForeigns()
        }, [ingresso])
    )

    const handleSave = async() => {

        if(!espectadorId){
            setErro('Selecione pelo menos um espectador válido.')
            return
        }

        if(!eventoDivulgadoId){
            setErro('Selecione pelo menos um evento divulgado válido.')
            return
        }

        if(!cupomId){
            setErro('Selecione pelo menos um cupom válido.')
            return
        }

        if(!vendaId){
            setErro('Selecione pelo menos uma venda válida.')
            return
        }

        setErro('')
        setSaving(true)

        try{
            const res = await fetch(`http://localhost:8000/ingresso/${ingresso.id}/`, {
                method: 'PATCH',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({

                    espectador: espectadorId,
                    evento_divulgado: eventoDivulgadoId,
                    cupom_aplicado: cupomId,
                    venda: vendaId,
                    validado: validado
                })
            })

            if(!res.ok){
                setErro('Erro ao salvar ingresso. Verifique os campos.')
                return
            }

            navigation.navigate("Ingresso")
        }catch(e){
            setErro('Não foi possivel conectar a API.')
        }finally {
            setSaving(false)
        }
    }

    //converter ID do espectador para nome
    const getNomeEspectador = (id:number) => {
        const encontrado = espectador.find((e) => e.id === id)
        return encontrado ? encontrado.nome : `Espectador #${id}`
    }

    //converter ID do venda para nome
    const getNomeVenda = (id:number) => {
        const encontrado = venda.find((v) => v.id === id)
        if (!encontrado) return `Venda #${id}`
        return `ID: #${encontrado.id} -  Pagador: ${getNomeEspectador(encontrado.pagador)} - Preço: R$${encontrado.preco_total}`
    }

    //converter ID do cupom para nome
    const getNomeCupom = (id:number) => {
        const encontrado = cupom.find((c) => c.id === id)
        if (!encontrado) return `Cupom #${id}`
        return `ID: #${encontrado.id} -  Porcentagem: ${encontrado.porcentagem_desconto}% - Data Vencimento: ${encontrado.data_vencimento}`
    }

    //converter ID do evento para nome
    const getNomeEvento = (id:number) => {
        const encontrado = espectador.find((ev) => ev.id === id)
        return encontrado ? encontrado.nome : `Evento #${id}`
    }

    //converter ID do divulgacao_evento para nome
    const getNomeEventoDivulgado = (id:number) => {
        const encontrado = eventoDivulgado.find((d) => d.id === id)
        if (!encontrado) return `Evento Divulgado #${id}`
        return `ID: #${encontrado.id} -  Evento: ${getNomeEvento(encontrado.evento)} - Data: ${encontrado.data}`
    }

    return (
        <View style={styles.container}>
            <Image
                source={require('@/assets/images/bg_padrao.jpg')}
                style={[StyleSheet.absoluteFill, styles.image]}
                resizeMode='cover'
            />

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/*Titulo*/}
                <View style={styles.tituloBox}>
                    <Text style={styles.titulo}>EDITAR INGRESSO</Text>
                </View>

                <View style={styles.formCard}>


                    {/*Espectador*/}
                    <View style={styles.campoGrupo}>
                        <View style={styles.labelContainer}>
                            <Text style={styles.label}> Espectador: </Text>
                        </View>
                    
                        <Picker  selectedValue={espectadorId} onValueChange={setEspectadorId}>
                            <Picker.Item label="Selecione um espectador" value={0} />
                            {espectador.map((e) => (
                                <Picker.Item key={e.id} label={e.nome} value={e.id}/>
                            ))}
                        </Picker>
                    </View>
                    
                    {/*Evento Divulgado*/}
                    <View style={styles.campoGrupo}>
                        <View style={styles.labelContainer}>
                            <Text style={styles.label}> Evento Divulgado: </Text>
                        </View>

                        <Picker selectedValue={eventoDivulgadoId} onValueChange={setEventoDivulgadoId}>
                            <Picker.Item label="Selecione um Evento Divulgado" value={0} />
                            {eventoDivulgado.map((d) => (
                                <Picker.Item key={d.id} label={getNomeEventoDivulgado(d.id)} value={d.id}/>
                            ))}
                        </Picker>
                    </View>

                    {/*Cupom*/}
                    <View style={styles.campoGrupo}>
                        <View style={styles.labelContainer}>
                            <Text style={styles.label}> Cupom: </Text>
                        </View>

                        <Picker selectedValue={cupomId} onValueChange={setCupomId}>
                            <Picker.Item label="Selecione um cupom" value={0} />
                            {cupom.map((c) => (
                                <Picker.Item key={c.id} label={getNomeCupom(c.id)} value={c.id}/>
                            ))}
                        </Picker>
                    </View>

                    {/*Venda*/}
                    <View style={styles.campoGrupo}>
                        <View style={styles.labelContainer}>
                            <Text style={styles.label}> Venda: </Text>
                        </View>

                        <Picker selectedValue={vendaId} onValueChange={setVendaId}>
                            <Picker.Item label="Selecione uma venda" value={0} />
                            {venda.map((v) => (
                                <Picker.Item key={v.id} label={getNomeVenda(v.id)} value={v.id}/>
                            ))}
                        </Picker>
                    </View>

                    {/*Validação*/}
                    <View style={styles.campoGrupo}>
                        <View style={styles.labelContainer}>
                            <Text style={styles.label}> Validado: </Text>
                        </View>
                        
                        
                        <TouchableOpacity
                            style={styles.checkboxItem}
                            activeOpacity={0.75}
                            onPress={() => setValidado(prev => !prev)}
                        >
                            <Ionicons
                                name={validado ? "checkbox" : "square-outline"}
                                size={22}
                                color={validado ? COR_ENTIDADE : "#444"}
                            />
                            <Text style={styles.checkboxLabel}>{validado ? "Validado" : "Não validado"}</Text>
                        </TouchableOpacity>
                        
                    </View>

                    {/*Botão para envio*/}
                    <View style={styles.acoesContainer}>
                        {saving ? (
                            <ActivityIndicator size='large' color={COR_ENTIDADE}/>
                        ) : (
                            <TouchableOpacity
                                style={styles.submitButton}
                                activeOpacity={0.75}
                                onPress={handleSave}
                            >
                                <Text style={styles.submitButtonText}>SALVAR</Text>
                            </TouchableOpacity>
                        )}
                        <TouchableOpacity
                            style={styles.voltarButton}
                            activeOpacity={0.75}
                            onPress={() => navigation.navigate('Ingresso')}
                        >
                            <Text>VOLTAR</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                {/*Erros*/}
                {!!erro && (
                    <View style={styles.erroBox}>
                        <Text style={styles.erroText}>{erro}</Text>
                    </View>
                )}
            </ScrollView>
        </View>
    )

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5'
    },
    image: {
        width: '100%',
        height: '100%'
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 16,
        paddingTop: 20,
        paddingBottom: 40,
        alignItems: 'center'
    },
    tituloBox: {
        backgroundColor: 'white',
        borderColor: COR_ENTIDADE,
        borderWidth: 5,
        borderTopWidth: 10,
        borderBottomWidth: 0,
        borderTopLeftRadius: 14,
        borderTopRightRadius: 14,
        paddingVertical: 10,
        paddingHorizontal: 24,
        zIndex: 1
    },
    titulo: {
        fontSize: 28,
        fontWeight: '900',
        color: '#111',
        textAlign: 'center',
        textShadowColor: 'rgb(117,116,116)',
        textShadowOffset: { width: 0, height: 3},
        textShadowRadius: 1
    },
    formCard: {
        width: '100%',
        backgroundColor: "rgba(216, 237, 247, 0.95)",
        borderColor: COR_ENTIDADE,
        borderWidth: 3,
        borderBottomWidth: 14,
        borderRadius: 16,
        padding: 16
    },
    campoGrupo: {
        marginBottom: 14
    },
    labelContainer: {
        borderBottomWidth: 1,
        borderBottomColor: "rgba(0,0,0,0.5)",
        borderStyle: "dotted",
        paddingBottom: 3,
        marginBottom: 8
    },
    label: {
        fontWeight: 'bold',
        fontSize: 16,
        color: '#111',
    },
    input: {
        backgroundColor: '#fff',
        borderRadius: 6,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 15,
        color: '#111',
        minHeight: 44,
        elevation: 2
    },
    checkboxList: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 8,
        gap: 6
    },
    checkboxItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingVertical: 6,
        borderBottomWidth: 1,
        borderBottomColor: "rgba(0, 0, 0, 0.1)"
    },
    checkboxLabel: {
        fontSize: 16,
        color: '#111',
        flex: 1
    },
    acoesContainer: {
        marginTop: 12,
        alignItems: 'center',
        gap: 10
    },
    submitButton: {
        width: 200,
        height: 50,
        backgroundColor: '#868f9f',
        borderColor: '#42474e',
        borderWidth: 3,
        borderBottomWidth: 6,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center'
    },
    submitButtonText: {
        color: '#111',
        fontWeight: '900',
        fontSize: 16,
        letterSpacing: 1
    },
    voltarButton: {
        paddingVertical: 8,
        paddingHorizontal: 20
    },
    erroBox: {
        marginTop: 14,
        width: '100%',
        borderWidth: 3,
        borderColor: 'red',
        backgroundColor: 'rgba(255,0,0,0.25)',
        borderRadius: 10,
        padding: 10,
        alignItems: 'center'
    },
    erroText: {
        color: '#800000',
        fontWeight: 'bold',
        fontSize: 14,
        textAlign: 'center'
    }
})

export default EditarIngressoScreen