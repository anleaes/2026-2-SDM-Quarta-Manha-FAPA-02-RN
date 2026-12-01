import { DrawerParamList } from "@/navigation/DrawNavigator";
import { Picker } from "@expo/ui";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Assinatura } from "../assinatura/AssinaturasScreen";
import { Espectador } from "../espectador/EspectadoresScreen";

type Props = DrawerScreenProps<DrawerParamList, "EditarCartaoVIP">

const COR_ENTIDADE = 'rgb(221, 42, 42)'



const EditarCartaoVipScreen = ({navigation, route}: Props) => {

    const {cartaoVIP} = route.params

    const [espectador, setEspectador] = useState<Espectador[]>([]) 
    const [assinatura, setAssinatura] = useState<Assinatura[]>([])
    const [espectadorId, setEspectadorId] = useState(cartaoVIP.espectador)
    const [assinaturaId, setAssinaturaId] = useState(cartaoVIP.assinatura)
    const [validade, setValidade] = useState(cartaoVIP.validade)
    const [saving, setSaving] = useState(false)
    const [erro, setErro] = useState('')
    
    const fetchForeigns = async() => {
        try{
            const [resEspectador, resAssinatura] = await Promise.all([
            fetch('http://localhost:8000/espectador/', {cache: 'no-store'}),
            fetch('http://localhost:8000/assinatura/', {cache: 'no-store'}),
        ])
        const dataEspectador = await resEspectador.json()
        const dataDivulgacaoEvento = await resAssinatura.json()
        
        setEspectador(dataEspectador)
        setAssinatura(dataDivulgacaoEvento)

        }catch(e){
            setErro('Não foi possivel carregar as foreigns datas.')
        }
    }

    useFocusEffect(
        useCallback(() => {
            setEspectadorId(cartaoVIP.espectador)
            setAssinaturaId(cartaoVIP.assinatura)
            setValidade(cartaoVIP.validade)
            setErro('')
            fetchForeigns()
        }, [cartaoVIP])
    )

    const handleSave = async() => {

        if(!espectadorId){
            setErro('Selecione pelo menos um espectador válido.')
            return
        }

        if(!assinaturaId){
            setErro('Selecione uma assinatura válida.')
            return
        }

        if(!validade.trim()){
            setErro('Selecione pelo menos uma validade.')
            return
        }

        setErro('')
        setSaving(true)

        try{
            const res = await fetch(`http://localhost:8000/cartao_vip/${cartaoVIP.id}/`, {
                method: 'PATCH',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({

                    espectador: espectadorId,
                    assinatura: assinaturaId,
                    validade: validade
                })
            })

            if(!res.ok){
                setErro('Erro ao salvar cartão VIP. Verifique os campos.')
                return
            }

            navigation.navigate("CartaoVIP")
        }catch(e){
            setErro('Não foi possivel conectar a API.')
        }finally {
            setSaving(false)
        }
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
                    <Text style={styles.titulo}>EDITAR CARTÃO VIP</Text>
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
                    
                    {/*Assinatura*/}
                    <View style={styles.campoGrupo}>
                        <View style={styles.labelContainer}>
                            <Text style={styles.label}> Assinatura: </Text>
                        </View>

                        <Picker selectedValue={assinaturaId} onValueChange={setAssinaturaId}>
                            <Picker.Item label="Selecione uma assinatura" value={0} />
                            {assinatura.map((a) => (
                                <Picker.Item key={a.id} label={a.nome} value={a.id}/>
                            ))}
                        </Picker>
                    </View>

                    {/*Validade*/}
                    <View style={styles.campoGrupo}>
                        <View style={styles.labelContainer}>
                            <Text style={styles.label}>Validade:</Text>
                        </View>

                        <TextInput
                            value={validade}
                            onChangeText={setValidade}
                            style={styles.input}
                            placeholder="AAAA-MM-DD (ex: 2026-01-01)"
                            maxLength={10}
                        />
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
                            onPress={() => navigation.navigate('CartaoVIP')}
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

export default EditarCartaoVipScreen