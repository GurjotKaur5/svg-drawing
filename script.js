const svg = document.getElementById("drawingArea");
const clearBtn = document.getElementById("clearBtn");

let isDrawing = false;
let polyline = null;

svg.addEventListener("mousedown", function (event) {
    isDrawing = true;

    polyline = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "polyline"
    );

    polyline.setAttribute("stroke", "black");
    polyline.setAttribute("stroke-width", "2");
    polyline.setAttribute("fill", "none");

    polyline.setAttribute(
        "points",
        event.offsetX + "," + event.offsetY
    );

    svg.appendChild(polyline);
});

svg.addEventListener("mousemove", function (event) {
    if (!isDrawing) return;

    let points = polyline.getAttribute("points");
    points += " " + event.offsetX + "," + event.offsetY;
    polyline.setAttribute("points", points);
});

svg.addEventListener("mouseup", function () {
    isDrawing = false;
});

svg.addEventListener("mouseleave", function () {
    isDrawing = false;
});

clearBtn.addEventListener("click", function () {
    svg.innerHTML = "";
});
