async function sendName() {
    const name = document.getElementById('nameInput').value;
    if (!name) {
        document.getElementById('responseText').innerText = "Please enter your name!";
        return;
    }

    const response = await fetch('/greet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name })
    });

    const data = await response.json();
    document.getElementById('responseText').innerText = data.message;
}
