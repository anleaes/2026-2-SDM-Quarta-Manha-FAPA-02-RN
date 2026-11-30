import { DrawerParamList } from "@/navigation/DrawNavigator";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { useState } from "react";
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
    


    return null
}

export default EditarCartaoVipScreen