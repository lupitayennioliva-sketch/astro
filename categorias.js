const categorias = {
  "men's clothing": "Ropa de hombre",
  "women's clothing": "Ropa de mujer",
  jewelery: "Joyería",
  electronics: "Electrónica",
};

export const traducir = (c) => categorias[c] ?? c;