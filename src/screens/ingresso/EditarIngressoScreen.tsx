import { DrawerParamList } from "@/navigation/DrawNavigator";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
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
    const [cupomId, setCupomId] = useState(ingresso.cupom_aplicado)
    const [vendaId, setVendaId] = useState(ingresso.venda)
    const [validado, setValidado] = useState(ingresso.validado)
    
    const [saving, setSaving] = useState(false)
    const [erro, setErro] = useState('')

    const fetchForeigns = async() => {
        try{
            const [resEspectador, resDivulgacaoEvento, resVenda, resCupom, resEvento] = await Promise.all([
            fetch('http://localhost:8000/espectador/'),
            fetch('http://localhost:8000/divulgacao_evento/'),
            fetch('http://localhost:8000/venda/'),
            fetch('http://localhost:8000/cupom/'),
            fetch('http://localhost:8000/evento/')
        ])
        const dataEspectador = await resEspectador.json()
        const dataDivulgacaoEvento = await resDivulgacaoEvento.json()
        const dataVenda = await resVenda.json()
        const dataCupom = await resCupom.json()
        const dataEvento = await resEvento.json()
        
        setEspectador(dataEspectador)
        setEventoDivulgado(dataDivulgacaoEvento)
        setVenda(dataVenda)
        setCupom(dataCupom)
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

}

export default EditarIngressoScreen