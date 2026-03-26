import { Router } from "express";
import CartManager from "../managers/CartManager.js";

const router = Router();
const cartManager = new CartManager("./carts.json");

// POST / (crear carrito)
router.post("/", async (req, res) => {
    const cart = await cartManager.createCart();
    res.json(cart);
});

// GET /:cid (productos del carrito)
router.get("/:cid", async (req, res) => {
    const id = parseInt(req.params.cid);
    const cart = await cartManager.getCartById(id);

    cart ? res.json(cart.products) : res.status(404).send("Carrito no encontrado");
});

// POST /:cid/product/:pid (agregar producto)
router.post("/:cid/product/:pid", async (req, res) => {
    const cid = parseInt(req.params.cid);
    const pid = parseInt(req.params.pid);

    const updatedCart = await cartManager.addProductToCart(cid, pid);

    updatedCart ? res.json(updatedCart) : res.status(404).send("Carrito no encontrado");
});

// DELETE producto del carrito
router.delete("/:cid/products/:pid", async (req, res) => {
    const { cid, pid } = req.params;

    const result = await cartManager.deleteProductFromCart(cid, pid);

    result ? res.json(result) : res.status(404).send("Carrito no encontrado");
});

// PUT actualizar carrito completo
router.put("/:cid", async (req, res) => {
    const { cid } = req.params;

    const result = await cartManager.updateCart(cid, req.body.products);

    result ? res.json(result) : res.status(404).send("Carrito no encontrado");
});

// PUT actualizar cantidad
router.put("/:cid/products/:pid", async (req, res) => {
    const { cid, pid } = req.params;
    const { quantity } = req.body;

    const result = await cartManager.updateProductQuantity(cid, pid, quantity);

    result ? res.json(result) : res.status(404).send("Carrito no encontrado");
});

// DELETE vaciar carrito
router.delete("/:cid", async (req, res) => {
    const { cid } = req.params;

    const result = await cartManager.clearCart(cid);

    result ? res.json(result) : res.status(404).send("Carrito no encontrado");
});

export default router;