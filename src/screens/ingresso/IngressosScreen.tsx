import { DrawerParamList } from "@/navigation/DrawNavigator";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { DivulgacaoEvento } from "../divulgacao_evento/DivulgacaoEventosScreen";
import { Espectador } from "../espectador/EspectadoresScreen";
import { Venda } from "../venda/VendasScreen";


type Props = DrawerScreenProps<DrawerParamList, "Ingresso">

const COR_APP = 'rgb(67, 88, 207)'
const COR_APP_SEC = 'rgba(0, 0, 255, 0.151)'

export type Ingresso = {
    id: number,
    espectador: number,
    evento_divulgado: number,
    venda: number,
    preco_final: string,
    validado: boolean
}

const IngressosScreen = ({navigation}: Props) => {

    const [espectador, setEspectador] = useState<Espectador[]>([])
    const [divulgacao_evento, setDivulgacaoEvento] = useState<DivulgacaoEvento[]>([])
    const [venda, setVenda] = useState<Venda[]>([])
    const [carregamento, setCarregamento] = useState(true)

    const fetchDados = async() => {
        setCarregamento(true)
        const [resEspectador, resDivulgacaoEvento, resVenda] = await Promise.all([
            fetch('http://localhost:8000/espectador/', { cache: 'no-store'}),
            fetch('http://localhost:8000/divulgacao_evento/', { cache: 'no-store'}),
            fetch('http://localhost:8000/venda/', { cache: 'no-store'})
        ])
        const dataEspectador = await resEspectador.json()
        const dataDivulgacaoEvento = await resDivulgacaoEvento.json()
        const dataVenda = await resVenda.json()
        setEspectador(dataEspectador)
        setDivulgacaoEvento(dataDivulgacaoEvento)
        setVenda(dataVenda)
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
        setVenda(prev => prev.filter(ingresso => ingresso.id !== id))
    }

    //converter ID do espectador para nome
    const getNomeEspectador = (id:number) => {
        const encontrado = espectador.find((e) => e.id === id)
        return encontrado ? encontrado.nome : `Espectador #${id}`
    }
    
    //converter ID do divulgacao_evento para nome
    const getNomePagador = (id:number) => {
        const encontrado = divulgacao_evento.find((d) => d.id === id)
        if (!encontrado) return `Evento Divulgado #${id}`
        return `Evento Divulgado #${encontrado.id} -  Evento: ${encontrado.evento} - Data: ${encontrado.data}`
    }

    //converter ID do venda para nome
    const getNomeVenda = (id:number) => {
        const encontrado = venda.find((v) => v.id === id)
        if (!encontrado) return `Venda #${id}`
        return `Venda #${encontrado.id} -  Pagador: ${encontrado.pagador} - Preço: ${encontrado.preco_total}`
    }
    

    return null
}

export default IngressosScreen