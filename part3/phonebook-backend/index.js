require("dotenv").config();

const express = require("express");
const morgan = require("morgan");
const Person = require("./models/notes");

const app = express();
app.use(express.static("dist"));
app.use(express.json());

morgan.token("body", (req) => req.body);

app.use(
  morgan((tokens, req, res) => {
    return [
      tokens.method(req, res),
      tokens.url(req, res),
      tokens.status(req, res),
      tokens.res(req, res, "content-length"),
      "-",
      tokens["response-time"](req, res),
      "ms",
      JSON.stringify(tokens.body(req, res)),
    ].join(" ");
  }),
);

// const persons = [
//   {
//     name: "Arto Hellas",
//     number: "040-123456",
//     id: "1",
//   },
//   {
//     name: "Ada Lovelace",
//     number: "39-44-5323523",
//     id: "2",
//   },
//   {
//     name: "Dan Abramov",
//     number: "12-43-234345",
//     id: "3",
//   },
//   {
//     name: "Mary Poppendieck",
//     number: "39-23-6423122",
//     id: "4",
//   },
// ];

app.get("/", (req, res) => {
  res.status(404).send("<p>Please use valid resource url.</p>");
});

app.get("/info", (req, res) => {
  Person.find({})
    .then((persons) => {
      res.send(`
        <p>Phonebook has info for ${persons.length} people</p>
        <p>${date}</p>
        `);
    })
    .catch((err) => {
      console.log("error while fetching persons", err.message);
    });
});

app.get("/api/persons", (req, res) => {
  Person.find({}).then((persons) => {
    if (!persons || persons.length === 0) {
      return res.send("There are no person info stored.");
    }
    res.json(persons);
  });
});

app.get("/api/persons/:id", (req, res) => {
  Person.findById(req.params.id).then((person) => {
    if (person) {
      res.json(person);
    } else {
      res
        .status(404)
        .json({ error: `No person found with id ${req.params.id}` });
    }
  });
});

app.post("/api/persons", (req, res) => {
  const { name, number } = req.body;

  if (!name || !number) {
    return res.status(400).json({ error: "name or number field is missing" });
  }

  const newPerson = new Person({
    name,
    number,
  });

  newPerson.save().then((person) => {
    res.json(person);
  });
});

app.delete("/api/persons/:id", (req, res) => {
  Person.findByIdAndDelete(req.params.id);

  // Either there was a person or not, sending 204
  res.status(204).end();
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
