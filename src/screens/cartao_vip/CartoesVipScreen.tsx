import { DrawerParamList } from "@/navigation/DrawNavigator";
import { DrawerScreenProps } from "@react-navigation/drawer";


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
    return null
} 

export default CartoesVIPScreen