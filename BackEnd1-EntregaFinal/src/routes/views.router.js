import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";
import CartManager from "../managers/CartManager.js";

const cartManager = new CartManager();
const router = Router();
const productManager = new ProductManager("./products.json");

router.get("/products", async (req, res) => {

    const result = await productManager.getProducts(req.query);

    res.render("products", result);
});

router.get("/realtimeproducts", async (req, res) => {

    const result = await productManager.getProducts({});

    res.render("realTimeProducts", { products: result.payload });
});

router.get("/products/:pid", async (req, res) => {

    const product = await productManager.getProductById(req.params.pid);

    res.render("productDetail", { product });
});

router.get("/carts/:cid", async (req, res) => {

    const cart = await cartManager.getCartById(req.params.cid);

    res.render("cart", { cart });
});

export default router;