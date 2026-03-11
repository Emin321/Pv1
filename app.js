const express = require('express');

const app = express();
app.use(express.json()); 
const PORT = 3000;
let users = [];

// pokretanje servera
app.listen(PORT, () => {
    console.log(`Port servera  ${PORT}`);
});
// ruta
app.get('/', (req, res) => {
    res.send('Test Test Test');
});

app.get('/about', (req, res) => {
    res.send('about about about');
});

app.get('/kontakt', (req, res) => {
    res.send('kontakt kontakt kontakt');
});
app.get('/users', (req , res)=> {
    res.json(users);
});

app.post('/users', (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name
  };

  users.push(newUser);

  res.json(newUser);
});
app.put('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).send("User not found");
  }

  user.name = req.body.name;

  res.json(user);
});
app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);

  users = users.filter(u => u.id !== id);

  res.send("User deleted");
});