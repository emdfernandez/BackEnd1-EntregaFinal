import express from "express";
import { Server } from "socket.io";
import { engine } from "express-handlebars";
import productsRouter from "./routes/products.router.js"
import cartsRouter from "./routes/carts.router.js";
import viewsRouter from "./routes/views.router.js";
import ProductManager from "./managers/ProductManager.js";
import mongoose from "mongoose";

mongoose.connect("mongodb://localhost:27017/ecommerce")
    .then(() => console.log("Mongo conectado"))
    .catch(err => console.log(err));



const app = express();
const PORT = 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", "./src/views");

app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);
app.use("/", viewsRouter);

const httpServer = app.listen(PORT, () => {
    console.log(`Servidor escuchando en puerto ${PORT}`);
});

const io = new Server(httpServer);

const productManager = new ProductManager("./product.json");

io.on("connection", async (socket) => {

    console.log("Nuevo cliente conectado");

    socket.on("addProduct", async (product) => {

        await productManager.addProduct({
            ...product,
            description: "Sin descripción",
            code: Date.now().toString(),
            status: true,
            stock: 10,
            category: "general",
            thumbnails: []
        });

        const products = await productManager.getProducts();

        io.emit("updateProducts", products);
    });

});

export { io };