const express = require("express");

const PORT = 3000;
const server = express();

// https://stackoverflow.com/questions/44816519/how-to-get-cookie-value-in-expressjs
function get_cookies(req) {
	let res = {};
    var cookie = req.headers.cookie;
	if (!cookie)
		return res;
    cookie = cookie.split('; ');
	cookie.forEach(e => {
		let temp = e.search("=");
		if (temp == -1)
			return;
		res[e.substring(0, temp)] = e.substring(temp + 1);
	})
	return res;
}

server.set("view engine", "ejs");

server.get("/", (req, res) => {
	res.redirect("/home");
	res.end();
});

server.get("/home", (req, res) => {
	let cookies = get_cookies(req);
	if (!cookies["login"])
	{
		res.redirect("/login");
		res.end();
		return;
	}
	res.render("home.ejs");
});

server.use(express.static(__dirname + "/../public"));

server.listen(PORT, () => {
	console.log(`Server listening on port ${PORT}.`);
});
