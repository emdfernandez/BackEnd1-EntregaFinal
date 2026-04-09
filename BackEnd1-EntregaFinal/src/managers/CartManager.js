import Cart from "../models/Cart.js";

export default class CartManager {
   
    constructor() {}

    async getCarts() {
        return await Cart.find();
    }

async getCartById(id) {
    return await Cart.findById(id).populate("products.product");
}
    async createCart() {
        return await Cart.create({ products: [] });
    }

    async addProductToCart(cid, pid) {

        const cart = await Cart.findById(cid);

        if (!cart) return null;

        const productInCart = cart.products.find(p => p.product.toString() === pid);

        if (productInCart) {
            productInCart.quantity += 1;
        } else {
            cart.products.push({ product: pid, quantity: 1 });
        }

        await cart.save();
        return cart;
    }

    async deleteProductFromCart(cid, pid) {
        const cart = await Cart.findById(cid);
        if (!cart) return null;

        cart.products = cart.products.filter(p => p.product.toString() !== pid);

        await cart.save();
        return cart;
    }

    async updateCart(cid, products) {
        const cart = await Cart.findById(cid);
        if (!cart) return null;

        cart.products = products;
        await cart.save();

        return cart;
    }

    async updateProductQuantity(cid, pid, quantity) {
        const cart = await Cart.findById(cid);
        if (!cart) return null;

        const product = cart.products.find(p => p.product.toString() === pid);

        if (product) {
            product.quantity = quantity;
        }

        await cart.save();
        return cart;
    }

    async clearCart(cid) {
        const cart = await Cart.findById(cid);
        if (!cart) return null;

        cart.products = [];
        await cart.save();

        return cart;
    }
}