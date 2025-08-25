document.getElementById("generate").addEventListener("click", async () => {
  const prompt = document.getElementById("prompt").value;
  const size = document.getElementById("ratio").value;
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = "Generating...";

  try {
    const res = await fetch("../api/api_generate.js", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, size })
    });
    const data = await res.json();
    if (data.url) {
      resultDiv.innerHTML = `<img src="${data.url}" alt="Generated Image" />`;
    } else {
      resultDiv.innerHTML = "Error generating image.";
    }
  } catch (err) {
    resultDiv.innerHTML = "Error: " + err.message;
  }
});