import { DrawerParamList } from "@/navigation/DrawNavigator";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { useState } from "react";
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
    


    return null
}

export default CriarIngressoScreen