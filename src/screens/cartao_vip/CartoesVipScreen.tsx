import { DrawerParamList } from "@/navigation/DrawNavigator";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { Espectador } from "../espectador/EspectadoresScreen";


type Props = DrawerScreenProps<DrawerParamList, "CartaoVIP">

export type CartaoVIP = {
    id: number,
    codigo_autenticador: string,
    validade: string,
    espectador: number,
    assinatura: number
}

const COR_APP= 'rgb(221, 42, 42)'
const COR_APP_SEC = 'rgba(221, 42, 42, 0.151)'

const CartoesVIPScreen = ({navigation}: Props) => {

    const [CartaoVIP, setCartaoVIP] = useState<CartaoVIP[]>([])
    const [espectador, setEspectador] = useState<Espectador[]>([])
    const [carregamento, setCarregamento] = useState(true)


    const fetchDados = async() => {
        setCarregamento(true)
        const [resCartaoVIP, resEspectador] = await Promise.all([
            fetch('http://localhost:8000/cartao_vip/', { cache: 'no-store'}),
            fetch('http://localhost:8000/espectador/', { cache: 'no-store'})
        ])
        const dataCartaoVIP = await resCartaoVIP.json()
        const dataEspectador = await resEspectador.json()
        setCartaoVIP(dataCartaoVIP)
        setEspectador(dataEspectador)
        setCarregamento(false)
    }

    useFocusEffect(
        useCallback(() => {
            fetchDados()
        }, [])
    )

    const handleDelete = async (id: number) => {
        const res = await fetch(`http://localhost:8000/cartao_vip/${id}/`, {
            method: 'DELETE',
        })
        setCartaoVIP(prev => prev.filter(cartaoVIP => cartaoVIP.id !== id))
    }

    //converter ID do espectador para nome
    const getNomeEspectador = (id:number) => {
        const encontrado = espectador.find((e) => e.id === id)
        return encontrado ? encontrado.nome : `Espectador #${id}`
    }

    return null
} 

export default CartoesVIPScreen