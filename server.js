
var express = require('express');
var fs = require('fs');

var app = express();

app.use(express.urlencoded({ extended: true }));

app.get('/', function(req, res) {

    res.send(`
        <html>
        <head>
            <title>Mon Formulaire</title>
            <style>
                body {
                    font-family: Arial;
                    background-color: #eee;
                }

                .container {
                    width: 350px;
                    margin: 80px auto;
                    padding: 20px;
                    background: white;
                    border-radius: 10px;
                }

                h1 {
                    text-align: center;
                }

                input {
                    width: 100%;
                    padding: 10px 0;
                    margin: 10px 0;
                }

                button {
                    width: 100%;
                    padding: 10px;
                    background: blue;
                    color: white;
                    border: none;
                }
            </style>
        </head>

        <body>
            <div class="container">

                <h1>Formulaire Etudiant</h1>

                <form action="/" method="POST">

                    <label>Nom :</label>
                    <input type="text" name="nom" required>

                    <label>Email :</label>
                    <input type="email" name="email" required>

                    <label>Etablissement :</label>
                    <input type="text" name="etablissement" required>

                    <label>Filiere :</label>
                    <input type="text" name="filiere" required>

                    <button type="submit">Envoyer</button>

                </form>
            </div>
        </body>
        </html>
    `);

});


// POST : Recevoir et enregistrer les données
app.post('/', function(req, res) {

    var nom = req.body.nom;
    var email = req.body.email;
    var etablissement = req.body.etablissement;
    var filiere = req.body.filiere;

    var etudiant = {
        nom: nom,
        email: email,
        etablissement: etablissement,
        filiere: filiere
    };

    var listeEtudiants = [];

    // Lire les anciennes données
    if (fs.existsSync('data.json')) {

        var contenu = fs.readFileSync('data.json', 'utf8');

        if (contenu != '') {
            listeEtudiants = JSON.parse(contenu);
        }
    }

    // Ajouter le nouvel étudiant
    listeEtudiants.push(etudiant);

    // Enregistrer dans data.json
    fs.writeFileSync('data.json', JSON.stringify(listeEtudiants, null, 4));

    // Afficher la confirmation
    res.send(`
        <html>
        <head>
            <title>Confirmation</title>
            <style>
                body {
                    font-family: Arial;
                    background-color: #eee;
                }

                .container {
                    width: 400px;
                    margin: 80px auto;
                    padding: 25px;
                    background: white;
                    border-radius: 10px;
                }

                h1 {
                    color: green;
                    text-align: center;
                    font-size: 22px;
                }

                p {
                    padding: 10px;
                    background: #f5f5f5;
                    border-radius: 5px;
                }

                a {
                    display: block;
                    text-align: center;
                    background: blue;
                    color: white;
                    padding: 12px;
                    text-decoration: none;
                    border-radius: 5px;
                    margin-top: 20px;
                }
            </style>
        </head>

        <body>
            <div class="container">

                <h1>Informations enregistrees avec succes !</h1>

                <p>Nom : ${nom}</p>
                <p>Email : ${email}</p>
                <p>Etablissement : ${etablissement}</p>
                <p>Filiere : ${filiere}</p>

                <a href="/">Retour au formulaire</a>

            </div>
        </body>
        </html>
    `);

});


// Demarrer le serveur
app.listen(3000, function() {
    console.log('Serveur demarre sur le port 3000');
});
