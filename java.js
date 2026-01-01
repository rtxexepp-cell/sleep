function showText() {
    document.getElementById("g").innerText = "กดเพื่อไรน้องบ่าว";
}

function spawnText() {
    const text = document.createElement("p");
    text.innerText = "ตื่นสายอะแย่มากงอลละ";
    text.className = "z";
    document.body.appendChild(text);
}