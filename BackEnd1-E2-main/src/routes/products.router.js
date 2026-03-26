import { io } from "../app.js";
import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";

const router = Router();
const productManager = new ProductManager("./product.json");

// GET /
router.get("/", async (req, res) => {

    const { limit, page, sort, query } = req.query;

    const result = await productManager.getProducts({
        limit: parseInt(limit) || 10,
        page: parseInt(page) || 1,
        sort,
        query
    });

    res.json(result);
});

// GET /:pid
router.get("/:pid", async (req, res) => {
    const id = parseInt(req.params.pid);
    const product = await productManager.getProductById(id);

    product ? res.json(product) : res.status(404).send("Producto no encontrado");
});

// POST /
router.post("/", async (req, res) => {

    const newProduct = await productManager.addProduct(req.body)

    const products = await productManager.getProducts()

    io.emit("updateProducts", products)

    res.json(newProduct)

})

// PUT /:pid
router.put("/:pid", async (req, res) => {
    const id = parseInt(req.params.pid);
    const updated = await productManager.updateProduct(id, req.body);

    updated ? res.json(updated) : res.status(404).send("Producto no encontrado");
});

// DELETE /:pid
router.delete("/:pid", async (req, res) => {

    const id = parseInt(req.params.pid)

    await productManager.deleteProduct(id)

    const products = await productManager.getProducts()

    io.emit("updateProducts", products)

    res.send("Producto eliminado")

})

export default router;