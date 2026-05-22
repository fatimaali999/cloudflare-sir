export default {
  async fetch(request, env) {

    const url = new URL(request.url);

    // Serve HTML page
    if (request.method === "GET" && url.pathname === "/") {

      const html = await fetch("file:///index.html");
      return new Response(html.body, {
        headers: {
          "Content-Type": "text/html"
        }
      });
    }

    // Save data
    if (request.method === "POST" && url.pathname === "/save") {

      const data = await request.json();

      const name = data.name;
      const email = data.email;

      await env.DB.prepare(
        "INSERT INTO users (name, email) VALUES (?, ?)"
      )
      .bind(name, email)
      .run();

      return new Response("Data Saved Successfully");
    }

    return new Response("Not Found", { status: 404 });
  }
}