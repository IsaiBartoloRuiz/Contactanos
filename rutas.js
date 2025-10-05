import { Router } from "express"; // desestructuración {Router}

const router = Router();

var artistas = ["Van Gog","Bethoven","Mozart","Da Vinci","Vivald"];

router.get("/", (req,res) => {
	res.render("home", { artistas });
});

router.get("/info/:c/:texto", (req,res) => {
	var c = req.params.c;
	var texto = req.params.texto;
	console.log(c);
	res.render("info", { c, texto });
});

// 👉 Nueva ruta contacto
router.get("/contacto", (req,res) => {
	res.render("contacto");
});

router.post("/contacto", (req,res) => {
	const { nombre, edad } = req.body;
	res.send(`Datos recibidos:<br>Nombre: ${nombre}<br>Edad: ${edad}`);
});

export default router;
