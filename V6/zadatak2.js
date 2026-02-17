const http = require('http');
const fs = require('fs');
const url = require('url');


function hashPassword(original) {
    let hash = "";
    for (let c of original) {
        let ascii = c.charCodeAt(0);
        let h = (ascii % 16) + 55;
        hash += String.fromCharCode(h);
    }
    return hash;
}

http.createServer(function(req, res) {

    if (req.method === 'POST') {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {

            // Parsiranje x-www-form-urlencoded podataka
            let params = new url.URLSearchParams(body);
            let username = params.get('username');
            let password = params.get('password');

            let hashed = hashPassword(password);

            // Učitavamo users.csv
            fs.readFile('users.csv', 'utf-8', (err, data) => {

                if (err) {
                    res.writeHead(500, {'Content-Type': 'text/xml'});
                    return res.end('<error>Greska pri citanju datoteke</error>');
                }

                let lines = data.trim().split('\n');

                let foundUser = null;

                for (let line of lines) {
                    let [u, p, name, surname, role] = line.split(',');

                    if (u === username && p === hashed) {
                        foundUser = { username: u, name, surname, role };
                        break;
                    }
                }

                // Kreiranje XML odgovora
                let now = new Date().toISOString();

                let xml = "";

                if (foundUser) {
                    xml =
`<login>
    <status>success</status>
    <timestamp>${now}</timestamp>
    <user>
        <username>${foundUser.username}</username>
        <name>${foundUser.name}</name>
        <surname>${foundUser.surname}</surname>
        <role>${foundUser.role}</role>
    </user>
</login>`;
                } else {
                    xml =
`<login>
    <status>failed</status>
    <timestamp>${now}</timestamp>
    <user>
        <username>${username}</username>
    </user>
</login>`;
                }

                res.writeHead(200, {'Content-Type': 'text/xml'});
                res.end(xml);
            });
        });
    }

}).listen(8080);

console.log("Server radi na http://localhost:8080");
