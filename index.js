// // server.js
// const express = require("express");
// const bodyParser = require("body-parser");

// const app = express();
// const PORT = 3000;

// app.use(bodyParser.json({ limit: "50mb" }));

// let requestScreenshot = false;
// let latestScreenshot = null;

// // Frontend
// app.get("/", (req, res) => {
//   res.send(`
//     <html>
//       <body style="background-color:black;">
//         <h2>Latest Screenshot</h2>
//         ${latestScreenshot ? `<img src="${latestScreenshot}" width="600"/>` : "<p>No screenshot yet</p>"}
//         <form action="/request" method="POST">
//           <button type="submit">Take New Screenshot</button>
//         </form>
//       </body>
//     </html>
//   `);
// });

// // Button triggers screenshot request
// app.post("/request", (req, res) => {
//   requestScreenshot = true;
//   res.redirect("/");
// });

// // Python polls here
// app.get("/need-screenshot", (req, res) => {
//   if (requestScreenshot) {
//     requestScreenshot = false;
//     res.json({ need: true });
//   } else {
//     res.json({ need: false });
//   }
// });

// // Python uploads base64 screenshot here
// app.post("/upload", (req, res) => {
//   latestScreenshot = req.body.image; // "data:image/png;base64,...."
//   res.json({ success: true });
// });

// app.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });




// server.js
const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json({ limit: "50mb" }));

let requestScreenshot = false;
let latestScreenshot = null;

// Frontend
app.get("/", (req, res) => {
  res.send(`
    <html>
      <body style="background-color:black;">
        <h2>Latest Screenshot</h2>
        ${latestScreenshot ? `<img src="${latestScreenshot}" width="600"/>` : "<p>No screenshot yet</p>"}
        <form action="/request" method="POST">
          <button type="submit">Take New Screenshot</button>
        </form>
      </body>
    </html>
  `);
});

// Button sets screenshot request
app.post("/request", (req, res) => {
  requestScreenshot = true;
  res.redirect("/");
});

// Python polls here
app.get("/need-screenshot", (req, res) => {
  if (requestScreenshot) {
    requestScreenshot = false;
    res.json({ need: true });
  } else {
    res.json({ need: false });
  }
});

// Python uploads base64 screenshot
app.post("/upload", (req, res) => {
  latestScreenshot = req.body.image; // "data:image/png;base64,...."
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
