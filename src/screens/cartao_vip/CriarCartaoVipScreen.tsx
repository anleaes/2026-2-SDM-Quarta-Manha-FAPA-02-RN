import { DrawerParamList } from "@/navigation/DrawNavigator";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { useState } from "react";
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

    


    return null
}

export default CriarCartaoVIPScreen