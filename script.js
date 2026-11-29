<script src="{% static 'drawing/script.js' %}"></script>
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let startX, startY;
let endX, endY;
let drawing = false;

canvas.addEventListener("mousedown", function(event) {
    const rect = canvas.getBoundingClientRect();

    startX = event.clientX - rect.left;
    startY = event.clientY - rect.top;

    drawing = true;
});

canvas.addEventListener("mouseup", function(event) {
    if (!drawing) return;

    const rect = canvas.getBoundingClientRect();

    endX = event.clientX - rect.left;
    endY = event.clientY - rect.top;

    const shape = document.getElementById("shape").value;
    const color = document.getElementById("color").value;

    ctx.strokeStyle = color;
    ctx.lineWidth = 2;

    if (shape === "line") {
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
    }

    else if (shape === "rectangle") {
        ctx.strokeRect(
            startX,
            startY,
            endX - startX,
            endY - startY
        );
    }

    else if (shape === "circle") {
        let radius = Math.sqrt(
            Math.pow(endX - startX, 2) +
            Math.pow(endY - startY, 2)
        );

        ctx.beginPath();
        ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
        ctx.stroke();
    }

    drawing = false;
});

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

