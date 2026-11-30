import { DrawerParamList } from "@/navigation/DrawNavigator";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { Assinatura } from "../assinatura/AssinaturasScreen";
import { Espectador } from "../espectador/EspectadoresScreen";


type Props = DrawerScreenProps<DrawerParamList, "CriarCartaoVIP">

const COR_ENTIDADE = 'rgb(67, 88, 207)'

const CriarCartaoVIPScreen = ({navigation}: Props) => {

    const [espectador, setEspectador] = useState<Espectador[]>([])
    const [assinatura, setAssinatura] = useState<Assinatura[]>([])
    const [espectadorId, setEspetadorId] = useState(0)
    const [assinaturaId, setAssinaturaId] = useState(0)
    const [validade, setValidade] = useState('')
    const [saving, setSaving] = useState(false)
    const [erro, setErro] = useState('')

    const fetchForeigns = async() => {
        try{
            const [resEspectador, resAssinatura] = await Promise.all([
            fetch('http://localhost:8000/espectador/'),
            fetch('http://localhost:8000/assinatura/'),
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
            setEspetadorId(0)
            setAssinaturaId(0)
            setValidade('')
            setErro('')
            fetchForeigns()
        }, [])
    )


    return null
}

export default CriarCartaoVIPScreen