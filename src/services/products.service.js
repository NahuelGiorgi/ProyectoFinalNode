import ProductModel from '../models/product.model.js';

export const getAllProductsService = async () => {
  return await ProductModel.getAll();
};

export const getProductByIdService = async (id) => {
  return await ProductModel.getById(id);
};

export const createProductService = async (data) => {
  return await ProductModel.create(data);
};

export const deleteProductService = async (id) => {
  return await ProductModel.delete(id);
};
