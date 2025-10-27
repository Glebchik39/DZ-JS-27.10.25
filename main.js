        const form = document.forms[0];
        const tableBody = document.getElementById("table-body");
        
        document.querySelector("#button_search").addEventListener("click", function () {
            const direction = form.travel.value;
            const date = form.input1.value;
            let tr = document.createElement("tr");
            tr.insertAdjacentHTML("beforeend", `<td>${direction}</td>`);
            tr.insertAdjacentHTML("beforeend", `<td>${date}</td>`);
            tableBody.appendChild(tr);
        });