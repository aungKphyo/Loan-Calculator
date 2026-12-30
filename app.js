let loan = document.getElementById("loan");
        let ir = document.getElementById("ir");
        let month = document.getElementById("month");
        let total = document.getElementById("total");

        function calculate(){
            let lonevalue = Number(loan.value)
            let irvalue = Number(ir.value);
            let monthvale = Number(month.value);
            let totalvalue = (lonevalue+(lonevalue*(irvalue/100)*(monthvale/12))).toFixed(2);
            total.textContent = totalvalue;

        }