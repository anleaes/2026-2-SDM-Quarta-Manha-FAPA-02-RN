import { DrawerParamList } from "@/navigation/DrawNavigator";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { Cupom } from "../cupom/CuponsScreen";
import { DivulgacaoEvento } from "../divulgacao_evento/DivulgacaoEventosScreen";
import { Espectador } from "../espectador/EspectadoresScreen";
import { Venda } from "../venda/VendasScreen";

type Props = DrawerScreenProps<DrawerParamList, "CriarIngresso">

const COR_ENTIDADE = 'rgb(67, 88, 207)'

const CriarIngressoScreen = ({navigation}: Props) => {
    
    const [espectador, setEspectador] = useState<Espectador[]>([])
    const [eventoDivulgado, setEventoDivulgado] = useState<DivulgacaoEvento[]>([])
    const [cupom, setCupom] = useState<Cupom[]>([])
    const [venda, setVenda] = useState<Venda[]>([])
    const [espectadorId, setEspectadorId] = useState(0)
    const [eventoDivulgadoId, setEventoDivulgadoId] = useState(0)
    const [cupomId, setCupomId] = useState(0)
    const [vendaId, setVendaId] = useState(0)
    const [validado, setValidado] = useState(false)
    const [saving, setSaving] = useState(false)
    const [erro, setErro] = useState('')
    
    const fetchForeigns = async() => {
        try{
            const [resEspectador, resDivulgacaoEvento, resVenda, resCupom] = await Promise.all([
            fetch('http://localhost:8000/espectador/'),
            fetch('http://localhost:8000/divulgacao_evento/'),
            fetch('http://localhost:8000/venda/'),
            fetch('http://localhost:8000/cupom/')
        ])
        const dataEspectador = await resEspectador.json()
        const dataDivulgacaoEvento = await resDivulgacaoEvento.json()
        const dataVenda = await resVenda.json()
        const dataCupom = await resCupom.json()
        
        setEspectador(dataEspectador)
        setEventoDivulgado(dataDivulgacaoEvento)
        setVenda(dataVenda)
        setCupom(dataCupom)

        }catch(e){
            setErro('Não foi possivel carregar as foreigns datas.')
        }
    }

    useFocusEffect(
        useCallback(() => {
            setEspectadorId(0)
            setEventoDivulgadoId(0)
            setCupomId(0)
            setVendaId(0)
            setValidado(false)
            setErro('')
            fetchForeigns()
        }, [])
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
            const res = await fetch('http://localhost:8000/ingresso/', {
                method: 'POST',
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

    return null
}

export default CriarIngressoScreen