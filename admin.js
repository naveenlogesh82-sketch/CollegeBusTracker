function addBus() {

    const busNo =
        document.getElementById("busNo").value;

    const route =
        document.getElementById("route").value;

    const time =
        document.getElementById("time").value;

    const bus = {
        busNo: busNo,
        route: route,
        time: time
    };

    let buses =
        JSON.parse(localStorage.getItem("buses")) || [];

    buses.push(bus);

    localStorage.setItem(
        "buses",
        JSON.stringify(buses)
    );

    alert("Bus Added Successfully!");

    document.getElementById("busNo").value = "";
    document.getElementById("route").value = "";
    document.getElementById("time").value = "";
}
function clearBuses(){

    localStorage.removeItem("buses");

    alert("All Buses Deleted");
}