app.get("/proxy", async (req, res) => {
  const url = req.query.url;
  if (!url) return res.status(400).send("Missing url");

  try {
    const response = await fetch(url);
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Content-Type", response.headers.get("content-type") || "audio/mpeg");
    const buffer = Buffer.from(await response.arrayBuffer());
    res.send(buffer);
  } catch (e) {
    res.status(500).send("Proxy error: " + e.message);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => console.log("Proxy running on " + PORT));
const contentType = response.headers.get("content-type") || "";
if (!contentType.includes("audio") && !contentType.includes("octet-stream")) {
  return res.status(502).send("Source did not return audio: " + contentType);
}
