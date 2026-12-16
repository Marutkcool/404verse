const output = document.getElementById("ascii-art");

const characters = " .,:;!|/\\()[]{}*#%@";

let time = 0;

function generateASCII() {
    const width = Math.min(100, Math.floor(window.innerWidth / 10));
    const height = 25;

    let art = "";

    for (let y = 0; y < height; y++) {
        let line = "";

        for (let x = 0; x < width; x++) {
            const dx = x - width / 2;
            const dy = y - height / 2;

            const distance = Math.sqrt(dx * dx + dy * dy);
            const angle = Math.atan2(dy, dx);

            const wave =
                Math.sin(distance * 0.55 - time) +
                Math.cos(angle * 5 + time * 0.7);

            const glow = Math.sin(wave * 2 + time);

            const index = Math.floor(
                (glow + 2) / 4 * (characters.length - 1)
            );

            line += characters[Math.max(0, Math.min(characters.length - 1, index))];
        }

        art += line + "\n";
    }

    output.textContent = art;
    time += 0.09;

    requestAnimationFrame(generateASCII);
}

generateASCII();
