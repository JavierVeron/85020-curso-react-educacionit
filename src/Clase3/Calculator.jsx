import { useState } from "react"
import CurrencyField from "./CurrencyField";

const Calculator = () => {
    const [valor, setValor] = useState(0);
    const [divisa, setDivisa] = useState("USD");
    const CAMBIO = 1500;

    const handleUSDChange = (val) => {
        setDivisa("USD");
        setValor(val);
    }

    const handleARSChange = (val) => {
        setDivisa("ARS");
        setValor(val);
    }

    const valorUSD = divisa == "ARS" ? Number((valor / CAMBIO).toFixed(2)) : valor;
    const valorARS = divisa == "USD" ? Number((valor * CAMBIO).toFixed(2)) : valor;

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-6">
                    <h1 className="fw-bold">Calculator</h1>
                    <CurrencyField divisa={"USD"} valor={valorUSD} onChange={handleUSDChange}  />
                    <CurrencyField divisa={"ARS"} valor={valorARS} onChange={handleARSChange}  />
                </div>
            </div>
        </div>
    )
}

export default Calculator