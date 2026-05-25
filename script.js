const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

function drawPoint(x, y, radius = 3, color = 'red') {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
}

function drawLine(x1, y1, x2, y2, color = 'black', width = 2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
}

function drawRectangle(x, y, width, height, color = 'black') {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
}

function drawCircle(x, y, radius, color = 'black') {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
}

function drawTriangle(x1, y1, x2, y2, x3, y3,  fillColor = null, strokeColor = 'black', width = 2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3);
    ctx.closePath();
    ctx.lineWidth = width;
    ctx.strokeStyle = strokeColor;
    ctx.stroke();
    if (fillColor) {
        ctx.fillStyle = fillColor;
        ctx.fill();
    }
}

function drawPolygon(points, fillColor = null, strokeColor = 'black', width = 2) {
    if (points.length < 3) return;

    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.closePath();

    ctx.lineWidth = width;
    ctx.strokeStyle = strokeColor;
    ctx.stroke();

    if (fillColor) {
        ctx.fillStyle = fillColor;
        ctx.fill();
    }
}

function drawText(text, x, y, color = 'black', font = '20px Arial') {
    ctx.fillStyle = color;
    ctx.font = font;
    ctx.fillText(text, x, y);
}

function drawImage(x, y, width, height) {
    const img = new Image();
    img.src = './images/imagen1.jpg';
    img.onload = () => {
        ctx.drawImage(img, x, y, width, height);
    }
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function dibujarPlanoCartesiano() {
    // Ejes X y Y
    ctx.beginPath();
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 2;
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();
    // Cuadricula
    ctx.beginPath();
    ctx.strokeStyle = 'gray';
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 10) {
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
    }
    for (let i = 0; i < canvas.height; i += 10) {
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
    }
    ctx.stroke();
    // Nombre de los ejes
    ctx.fillStyle = 'blue';
    ctx.font = '12px Arial';
    ctx.fillText('Y', canvas.width / 2, 10);
    ctx.fillText('X', 490, canvas.height / 2);
}

function drawLineFromAtoB() {
    const xCenter = canvas.width / 2;
    const yCenter = canvas.height / 2;
    let x1 = parseInt(document.getElementById('x1').value);
    let y1 = parseInt(document.getElementById('y1').value);
    let x2 = parseInt(document.getElementById('x2').value);
    let y2 = parseInt(document.getElementById('y2').value);
    y1*=-1;
    y2*=-1;
    drawLine(xCenter + x1, yCenter + y1, xCenter + x2, yCenter + y2);
}

let punto = {x: 0, y: 0, z:0};
let puntosEjeX = [];
let puntosEjeY = [];
function initPuntos() {
    for (let i = 0; i < 51; i++) {
        puntosEjeX.push({x: i*10, y: 250, z: 0});
        puntosEjeY.push({x: 250, y: i*10, z: 0});
    }
}
initPuntos();
function drawStar() {
    clearCanvas();
    dibujarPlanoCartesiano();
    for (let i = 0; i < 26; i++) {
        //Lineas del cuadrante superior derecho
        drawLine(puntosEjeY[i].x, puntosEjeY[i].y, puntosEjeX[25+i].x, puntosEjeX[25+i].y)
        //Lineas del cuadrante inferior derecho
        drawLine(puntosEjeX[25+i].x, puntosEjeX[25+i].y, puntosEjeY[50-i].x, puntosEjeY[50-i].y)
        //Lineas del cuadrante inferior izquierdo
        drawLine(puntosEjeX[i].x, puntosEjeX[i].y, puntosEjeY[25+i].x, puntosEjeY[25+i].y) 
        //Lineas del cuadrante superior izquierdo
        drawLine(puntosEjeX[i].x, puntosEjeX[i].y, puntosEjeY[25-i].x, puntosEjeY[25-i].y)
    }
}

function RotateStarOnZ(centroX=250, centroY=250, centroZ=0, angle) {
    let grados = angle * Math.PI / 180;
    let puntosEjeXRotados = [];
    let puntosEjeYRotados = [];
    const cos = Math.cos(grados);
    const sin = Math.sin(grados);
    //Rotacion de los puntos del eje X
    for (let i = 0; i < 51; i++) {
        let x = puntosEjeX[i].x - centroX;
        let y = puntosEjeX[i].y - centroY;
        let xRot = x * cos - y * sin;
        let yRot = x * sin + y * cos;
        let zRot = puntosEjeX[i].z;
        puntosEjeXRotados.push({x: xRot + centroX, y: yRot + centroY, z: zRot + centroZ});
    }
    //Rotacion de los puntos del eje Y
    for (let i = 0; i < 51; i++) {
        let x = puntosEjeY[i].x - centroX;
        let y = puntosEjeY[i].y - centroY;
        let xRot = x * cos - y * sin;
        let yRot = x * sin + y * cos;
        let zRot = puntosEjeY[i].z;
        puntosEjeYRotados.push({x: xRot + centroX, y: yRot + centroY, z: zRot + centroZ});
    }
    puntosEjeX=puntosEjeXRotados;
    puntosEjeY=puntosEjeYRotados;
    drawStar();
}

function RotateStarOnX(centroX=250, centroY=250, centroZ=0, angle) {
    let grados = angle * Math.PI / 180;
    let puntosEjeYRotados = [];
    const cos = Math.cos(grados);
    const sin = Math.sin(grados);
    //Rotacion de los puntos del eje Y
    for (let i = 0; i < 51; i++) {
        let x = puntosEjeY[i].x - centroX;
        let y = puntosEjeY[i].y - centroY;
        let z = puntosEjeY[i].z - centroZ;
        
        let xRot = x;
        let yRot = y * cos - z * sin;
        let zRot = y * sin + z * cos;

        puntosEjeYRotados.push({x: xRot + centroX, y: yRot + centroY, z: zRot + centroZ})
    }
    puntosEjeY=puntosEjeYRotados;
    drawStar();
}

function RotateStarOnY(centroX=250, centroY=250, centroZ=0, angle) {
    let grados = angle * Math.PI / 180;
    let puntosEjeXRotados = [];
    const cos = Math.cos(grados);
    const sin = Math.sin(grados);
    //Rotacion de los puntos del eje Y
    for (let i = 0; i < 51; i++) {
        let x = puntosEjeX[i].x - centroX;
        let y = puntosEjeX[i].y - centroY;
        let z = puntosEjeX[i].z - centroZ;
        
        let yRot = y;
        let xRot = x * cos + z * sin;
        let zRot = -x * sin + z * cos;

        puntosEjeXRotados.push({x: xRot + centroX, y: yRot + centroY, z: zRot + centroZ})
    }
    puntosEjeX=puntosEjeXRotados;
    drawStar();
}


let clockInterval = null;
function drawClock() {
    //Muestra el reloj en el centro del canvas
    const xCenter = canvas.width / 2;
    const yCenter = canvas.height / 2;
    const width  = canvas.width;
    const height = canvas.height;
    const radiusSeconds = width / 2-30;
    const radiusMinutes = width / 2-75;
    const widthLine = 2;
    const x = xCenter;
    const y = yCenter;
    const img = new Image();
    img.src = './images/reloj.png';
    img.onload = () => {
        let degreesSeconds = 270;
        let degreesMinutes = 270;
        clockInterval = setInterval(() => {
            ctx.drawImage(img, xCenter - width / 2, yCenter - height / 2, width, height);
            angleSeconds = degreesSeconds * 2 * Math.PI / 360;
            x1 = x + radiusSeconds * Math.cos(angleSeconds);
            y1 = y + radiusSeconds * Math.sin(angleSeconds);
            drawLine(x, y, x1, y1, 'green', widthLine);
        
            angleMinutes = degreesMinutes * 2 * Math.PI / 360;
            x1 = x + radiusMinutes * Math.cos(angleMinutes);
            y1 = y + radiusMinutes * Math.sin(angleMinutes);
            drawLine(x, y, x1, y1, "red", 4);

            degreesSeconds+=6;
            if (degreesSeconds == 270) degreesMinutes += 6;
            if (degreesSeconds == 360) degreesSeconds = 0;
            if (degreesMinutes == 360) degreesMinutes = 0;
        }, 1000);
    }
}

function stopClock() {
    clearInterval(clockInterval);
}



const size = 80;
const half = size / 2;

// Vertices de la figura tipo prisma
let cubeVertices = [

    // Frente
    { x: -60, y: 80, z: 50 },   // 0
    { x: 60,  y: 80, z: 50 },   // 1
    { x: 0,   y: -100, z: 50 }, // 2

    // Atrás
    { x: -60, y: 80, z: -50 },   // 3
    { x: 60,  y: 80, z: -50 },   // 4
    { x: 0,   y: -100, z: -50 }  // 5
];

// Caras de la figura
const cubeFaces = [

    // Frente
    {
        indices: [0,1,2],
        color: '#d946ef'
    },

    // Atrás
    {
        indices: [3,4,5],
        color: '#7e22ce'
    },

    // Lado izquierdo
    {
        indices: [0,2,5,3],
        color: '#9333ea'
    },

    // Lado derecho
    {
        indices: [1,2,5,4],
        color: '#a855f7'
    },

    // Cara superior
    {
        indices: [0,1,4,3],
        color: '#c026d3'
    }
];

function project3D(vertex, cx, cy) {
    return {
        x: cx + vertex.x,
        y: cy - vertex.y,  // Y hacia arriba en matemáticas, hacia abajo en canvas
        z: vertex.z
    };
}

function drawCube() {
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    clearCanvas();
    dibujarPlanoCartesiano();
    // Calcular profundidad media de cada cara (para pintar atrás primero)
    const facesToDraw = cubeFaces.map(face => {
        const projected = face.indices.map(i => project3D(cubeVertices[i], cx, cy));
        const avgZ = projected.reduce((sum, p) => sum + p.z, 0) / projected.length;
        return { face, projected, avgZ };
    });
    facesToDraw.sort((a, b) => a.avgZ - b.avgZ); // más lejos primero
    for (const { face, projected } of facesToDraw) {
        const points2D = projected.map(p => ({ x: p.x, y: p.y }));
        drawPolygon(points2D, face.color, 'black', 1);
    }
}

function rotatePoint3D(p, cx, cy, cz, axis, angleDeg) {
    const rad = angleDeg * Math.PI / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    let x = p.x - cx, y = p.y - cy, z = p.z - cz;
    let xRot, yRot, zRot;
    if (axis === 'Z') {
        xRot = x * cos - y * sin;
        yRot = x * sin + y * cos;
        zRot = z;
    } else if (axis === 'X') {
        xRot = x;
        yRot = y * cos - z * sin;
        zRot = y * sin + z * cos;
    } else { // 'Y'
        xRot = x * cos + z * sin;
        yRot = y;
        zRot = -x * sin + z * cos;
    }
    return { x: xRot + cx, y: yRot + cy, z: zRot + cz };
}
function rotateCube(axis, angle) {
    const cx = 0, cy = 0, cz = 0; // el cubo está centrado en el origen
    cubeVertices = cubeVertices.map(v => rotatePoint3D(v, cx, cy, cz, axis, angle));
    drawCube();
}




