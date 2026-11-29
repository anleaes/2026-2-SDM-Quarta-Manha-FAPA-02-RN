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



    return null
}

export default CriarIngressoScreen