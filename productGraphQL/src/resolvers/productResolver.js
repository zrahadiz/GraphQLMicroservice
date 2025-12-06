const axios = require("axios");
const CATALOG_URL = process.env.CATALOG_URL || "http://localhost:4001";

const resolvers = {
  Query: {
    product: async (_parent, { id }) => {
      try {
        const res = await axios.get(`${CATALOG_URL}/products/${id}`);
        return res.data;
      } catch (err) {
        if (err.response && err.response.status === 404) return null;
        throw err;
      }
    },

    products: async (_parent, { name, category }) => {
      try {
        const res = await axios.get(`${CATALOG_URL}/products`);
        let result = res.data;

        if (name) {
          result = result.filter((p) =>
            p.name.toLowerCase().includes(String(name).toLowerCase())
          );
        }

        if (category) {
          result = result.filter((p) => p.category === category);
        }

        return result;
      } catch (err) {
        throw new Error("Failed to fetch products");
      }
    },
  },

  Mutation: {
    createProduct: async (_parent, { data }) => {
      try {
        const res = await axios.post(`${CATALOG_URL}/products`, data);
        return res.data;
      } catch (err) {
        throw new Error("Failed to create product");
      }
    },

    updateProduct: async (_parent, { id, data }) => {
      try {
        const res = await axios.put(`${CATALOG_URL}/products/${id}`, data);
        return res.data;
      } catch (err) {
        if (err.response && err.response.status === 404)
          throw new Error("Product not found");
        throw new Error("Failed to update product");
      }
    },

    deleteProduct: async (_parent, { id }) => {
      try {
        await axios.delete(`${CATALOG_URL}/products/${id}`);
        return true;
      } catch (err) {
        if (err.response && err.response.status === 404) return false;
        throw new Error("Failed to delete product");
      }
    },
  },
};

module.exports = { resolvers };
