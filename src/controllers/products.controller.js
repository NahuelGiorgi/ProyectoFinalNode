import { getAllProductsService, getProductByIdService, createProductService, deleteProductService } from '../services/products.service.js';

export const getAllProducts = async (req, res) => {
  try {
    const productos = await getAllProductsService();
    res.json(productos);
  } catch {
    res.status(500).json({ error: 'Error al obtener productos' });
  }
};

export const getProductById = async (req, res) => {
  try {
    const producto = await getProductByIdService(req.params.id);
    if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(producto);
  } catch {
    res.status(500).json({ error: 'Error al obtener el producto' });
  }
};

export const createProduct = async (req, res) => {
  try {
    const nuevo = await createProductService(req.body);
    res.status(201).json(nuevo);
  } catch {
    res.status(500).json({ error: 'Error al crear producto' });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    await deleteProductService(req.params.id);
    res.json({ message: 'Producto eliminado' });
  } catch {
    res.status(500).json({ error: 'Error al eliminar producto' });
  }
};
