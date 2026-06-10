const buses =
    JSON.parse(localStorage.getItem("buses")) || [];

const table =
    document.getElementById("busTable");

buses.forEach(bus => {

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${bus.busNo}</td>
        <td>${bus.route}</td>
        <td>${bus.time}</td>
    `;

    table.appendChild(row);
});
function searchBus(){

    let input =
        document.getElementById("searchInput")
        .value
        .toLowerCase();

    let rows =
        document.querySelectorAll("#busTable tr");

    rows.forEach(row => {

        let route =
            row.children[1]
            .textContent
            .toLowerCase();

        if(route.includes(input)){
            row.style.display = "";
        }
        else{
            row.style.display = "none";
        }

    });
}