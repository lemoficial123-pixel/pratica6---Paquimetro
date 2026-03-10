class CalculoTempo{
    constructor(){
        this.valorPagar = 0;
    }
    calculartempo(){

        const minutoUsado = parseInt(document.getElementById("tempoUsado").value);
        const valorPagarCampo = document.getElementById("valorPagar");
        const pagamentoDiv = document.getElementById("pagamento")
        if (minutoUsado <=30){
            this.valorPagar = 1.00;
        }
         else if (minutoUsado <=60){
            this.valorPagar = 1.75;
        }
         else if (minutoUsado <=120){
            this.valorPagar = 3.00;
        }
         else{
            valorPagarCampo.innerText="Tempo máimo execido";
        }
        valorPagarCampo.innerText = "Valor a paga: R$ "+this.valorPagar.toFixed(2);

        pagamentoDiv.style.display = "block";
        
    }
    calcularPagamento(){
        const valorPago = parseFloat(document.getElementById("valorPago").value);
        const resultado = document.getElementById("resultado");
        if(valorPago > this.valorPagar){
            let troco = valorPago - this.valorPagar;
            resultado.innerText = "Troco: R$"+ troco.toFixed(2);
    }
        else if (valorPago < this.valorPagar){
            let troco = this.valorPagar - valorPago;
            resultado.innerText = "Valor insuficiente, falta pagar: R$"+ troco.toFixed(2);
        }
        else{
            resultado.innerText = "Pagamento realizado com sucesso";
        }
}
}
const app = new CalculoTempo();
