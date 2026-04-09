import Product from "../models/Product.js";

export default class ProductManager {

    constructor() {}
    
    async getProducts({ limit = 10, page = 1, sort, query }) {

        const filter = {};

        if (query) {
            if (query === "true" || query === "false") {
                filter.status = query === "true";
            } else {
                filter.category = query;
            }
        }

        const options = {
            limit,
            page,
            lean: true
        };

        if (sort) {
            options.sort = { price: sort === "asc" ? 1 : -1 };
        }

        const result = await Product.paginate(filter, options);

        return {
            status: "success",
            payload: result.docs,
            totalPages: result.totalPages,
            prevPage: result.prevPage,
            nextPage: result.nextPage,
            page: result.page,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevLink: result.hasPrevPage ? `?page=${result.prevPage}` : null,
            nextLink: result.hasNextPage ? `?page=${result.nextPage}` : null
        };
    }

    async getProductById(id) {
        return await Product.findById(id);
    }

    async addProduct(product) {
        return await Product.create(product);
    }

    async updateProduct(id, updatedFields) {
        return await Product.findByIdAndUpdate(id, updatedFields, { new: true });
    }

    async deleteProduct(id) {
        await Product.findByIdAndDelete(id);
        return true;
    }
}