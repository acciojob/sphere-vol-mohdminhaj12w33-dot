function volume_sphere() {
    let radius = Number(document.getElementById("radius").value);

    let volume;

    if (isNaN(radius) || radius < 0) {
        volume = NaN;
    } else {
        volume = (4 / 3) * Math.PI * Math.pow(radius, 3);
        volume = volume.toFixed(4);
    }

    document.getElementById("volume").value = volume;

    return false;
}

document.getElementById("MyForm").addEventListener("submit", function(event) {
    event.preventDefault();
    volume_sphere();
});