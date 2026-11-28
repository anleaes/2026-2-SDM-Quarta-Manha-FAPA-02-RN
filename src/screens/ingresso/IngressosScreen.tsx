import { DrawerParamList } from "@/navigation/DrawNavigator";
import { DrawerScreenProps } from "@react-navigation/drawer";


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
    return null
}

export default IngressosScreen