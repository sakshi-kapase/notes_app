const express = require("express");
const session = require("express-session");
const db = require("./db");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: "secret",
  resave: false,
  saveUninitialized: true
}));

// LOGIN PAGE
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/views/login.html");
});

// REGISTER PAGE
app.get("/register", (req, res) => {
  res.sendFile(__dirname + "/views/register.html");
});

// REGISTER
app.post("/register", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "INSERT INTO users (username, password) VALUES (?, ?)",
    [username, password],
    () => res.redirect("/")
  );
});

// LOGIN
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE username=? AND password=?",
    [username, password],
    (err, result) => {
      if (result.length > 0) {
        req.session.user = result[0];
        res.redirect("/dashboard");
      } else {
        res.send("Invalid login");
      }
    }
  );
});

// DASHBOARD
app.get("/dashboard", (req, res) => {
  if (!req.session.user) return res.redirect("/");

  db.query(
    "SELECT * FROM notes WHERE user_id=?",
    [req.session.user.id],
    (err, notes) => {
      let list = notes.map(n => `<li>${n.content}</li>`).join("");

      res.send(`
        <!DOCTYPE html>
        <html>
        <head>
        <style>
        body {
          font-family: Arial;
          background: #f4f4f4;
          padding: 20px;
        }
        
        .container {
          max-width: 500px;
          margin: auto;
          background: white;
          padding: 20px;
          border-radius: 10px;
        }
        
        input {
          width: 70%;
          padding: 10px;
        }
        
        button {
          padding: 10px;
          background: #4facfe;
          color: white;
          border: none;
        }
        
        li {
          margin: 10px 0;
          padding: 10px;
          background: #eee;
          border-radius: 5px;
        }
        
        .logout {
          display: inline-block;
          margin-top: 10px;
        }
        </style>
        </head>
        
        <body>
        
        <div class="container">
          <h2>Welcome ${req.session.user.username}</h2>
        
          <form method="POST" action="/add">
            <input name="content" placeholder="Write note" required>
            <button>Add</button>
          </form>
        
          <ul>
            ${notes.map(n => `<li>${n.content}</li>`).join("")}
          </ul>
        
          <a class="logout" href="/logout">Logout</a>
        </div>
        
        </body>
        </html>
        `);
    }
  );
});

// ADD NOTE
app.post("/add", (req, res) => {
  db.query(
    "INSERT INTO notes (user_id, content) VALUES (?, ?)",
    [req.session.user.id, req.body.content],
    () => res.redirect("/dashboard")
  );
});

// LOGOUT
app.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/");
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));