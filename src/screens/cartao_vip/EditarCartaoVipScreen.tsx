import { DrawerParamList } from "@/navigation/DrawNavigator";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { Assinatura } from "../assinatura/AssinaturasScreen";
import { Espectador } from "../espectador/EspectadoresScreen";

type Props = DrawerScreenProps<DrawerParamList, "EditarCartaoVIP">

const COR_ENTIDADE = 'rgb(67, 88, 207)'



const EditarCartaoVipScreen = ({navigation, route}: Props) => {

    const {cartaoVIP} = route.params

    const [espectador, setEspectador] = useState<Espectador[]>([]) 
    const [assinatura, setAssinatura] = useState<Assinatura[]>([])
    const [espectadorId, setEspetadorId] = useState(cartaoVIP.espectador)
    const [assinaturaId, setAssinaturaId] = useState(cartaoVIP.assinatura)
    const [validade, setValidade] = useState(cartaoVIP.validade)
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
            setEspetadorId(cartaoVIP.espectador)
            setAssinaturaId(cartaoVIP.assinatura)
            setValidade(cartaoVIP.validade)
            setErro('')
            fetchForeigns()
        }, [cartaoVIP])
    )

    return null
}

export default EditarCartaoVipScreen