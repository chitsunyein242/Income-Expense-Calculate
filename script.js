let editDiv;
        let btnIncomeClick = () =>{
             if (btnincome.innerHTML == "Insert Income"){
                addIncome();
             }else{
                updateIncome();
             }
        }
        let btnExpenseClick = () =>{
            if (btnexpense.innerHTML == "Insert Expense"){
                addExpense();
            }else{
                updateExpense();
            }
        }

        let addIncome = () =>{
           
             let name = incomeName.value;
             let amt =+ incomeAmount.value;
             let d = incomeDate.value;

             let outDiv = document.createElement("div");
             outDiv.classList.add("row","data");

             let nDiv = document.createElement("div");
             nDiv.innerHTML = name;

             let dDiv = document.createElement("div");
             dDiv.innerHTML = d;

             let amtDiv = document.createElement("div");
             amtDiv.innerHTML = amt;

             let btnDiv = document.createElement("div");
             btnDiv.innerHTML = `<button onclick="editIncome(this)"><i class="bi bi-pencil-square"></i></button>`;
             btnDiv.innerHTML += `<button onclick="deleteIncome(this)"><i class="bi bi-trash3-fill"></i></button>`;

             outDiv.append(nDiv,dDiv,amtDiv,btnDiv);

            allincome.append(outDiv);

            //  sum to total 
             let itvalue =+ itotal.innerHTML;
             itvalue += amt;
             itotal.innerHTML = itvalue;

            //  sum to balance 
            let bv =+ balance.innerHTML;
            bv += amt;
            balance.innerHTML = bv;

            incomeName.value = "";
            incomeAmount.value = "";
            incomeDate.value = "";
             
        }
        let updateIncome = () =>{
            let name = incomeName.value;
             let amt =+ incomeAmount.value;
             let d = incomeDate.value;

             let arr = editDiv.children;
            let oldamt =+ arr[2].innerHTML;

            let itvalue =+ itotal.innerHTML;
            itvalue -= oldamt;
            itvalue += amt;
            itotal.innerHTML = itvalue;

            let b = balance.innerHTML;
            b -= oldamt;
            b += amt;
            balance.innerHTML = b;

             arr[0].innerHTML = name;
             arr[1].innerHTML = d;
             arr[2].innerHTML = amt;
        }

        let addExpense = () =>{
             let name = expenseName.value;
             let amt =+ expenseAmount.value;
             let d = expenseDate.value;

             let outDiv = document.createElement("div");
             outDiv.classList.add("row","data");

             let nDiv = document.createElement("div");
             nDiv.innerHTML = name;

             let dDiv = document.createElement("div");
             dDiv.innerHTML = d;

             let amtDiv = document.createElement("div");
             amtDiv.innerHTML = amt;

             let btnDiv = document.createElement("div");
             btnDiv.innerHTML = `<button onclick="editExpense(this)"><i class="bi bi-pencil-square"></i></button>`;
             btnDiv.innerHTML += `<button onclick="deleteExpense(this)"><i class="bi bi-trash3-fill"></i></button>`;

             outDiv.append(nDiv,dDiv,amtDiv,btnDiv);

            allexpense.append(outDiv);

            //  sum to total 
             let etvalue =+ etotal.innerHTML;
             etvalue += amt;
             etotal.innerHTML = etvalue;

            //  sum to balance 
            let bv =+ balance.innerHTML;
            bv -= amt;
            balance.innerHTML = bv;

            expenseName.value = "";
            expenseAmount.value = "";
            expenseDate.value = "";
             
        }

        let updateExpense = () =>{
            let name = expenseName.value;
            let amt =+ expenseAmount.value;
            let d = expenseDate.value;

            let arr = editDiv.children;
            let oldamt =+ arr[2].innerHTML;

            let itvalue =+ etotal.innerHTML;
            itvalue -= oldamt;
            itvalue += amt;
            etotal.innerHTML = itvalue;

            let b =+ balance.innerHTML;
            b += oldamt;
            b -= amt;
            balance.innerHTML = b;

            arr[0].innerHTML = name;
            arr[1].innerHTML = d;
            arr[2].innerHTML = amt;

            incomeName.value = "";
            incomeAmount.value = "";
            incomeDate.value = "";
        }

        let deleteIncome = (btn) =>{
            let outDiv = btn.parentNode.parentNode;
            allincome.removeChild(outDiv);

            let arr = outDiv.children;
            let amt =+ arr[2].innerHTML;

            let itvalue =+ itotal.innerHTML;
            itvalue -= amt;
            itotal.innerHTML = itvalue;

            let b =+ balance.innerHTML;
            b -= amt;
            balance.innerHTML = b;
        }

        let editIncome = (btn) =>{
            let outDiv = btn.parentNode.parentNode;
            editDiv = outDiv;
            let arr = outDiv.children;

            let n = arr[0].innerHTML;
            let d = arr[1].innerHTML;
            let amt =+ arr[2].innerHTML;

            incomeName.value = n;
            incomeDate.type = Text;
            incomeDate.value = d;
            incomeAmount.value = amt;

            btnincome.innerHTML = "Update";
        }

        let deleteExpense = (btn) =>{
            let outDiv = btn.parentNode.parentNode;
            allexpense.removeChild(outDiv);

            let arr = outDiv.children;
            let amt =+ arr[2].innerHTML;

            let itvalue =+ etotal.innerHTML;
            itvalue -= amt;
            etotal.innerHTML = itvalue;

            let b =+ balance.innerHTML;
            b += amt;
            balance.innerHTML = b;

        }
        let editExpense = (btn) =>{
            let outDiv = btn.parentNode.parentNode;
            editDiv = outDiv;
            let arr = outDiv.children;

            let n = arr[0].innerHTML;
            let d = arr[1].innerHTML;
            let amt =+ arr[2].innerHTML;

            expenseName.value = n;
            expenseDate.type = Text;
            expenseDate.value = d;
            expenseAmount.value = amt;

            btnexpense.innerHTML = "Update";
        }