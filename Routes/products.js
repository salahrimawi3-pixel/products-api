import express from "express";

const productRoutes = express.Router();

let products = [
 { id: 1, name: "Laptop", price: 1200 },
 { id: 2, name: "Phone", price: 800 }
];



productRoutes.get("/", (request,response) =>{
     response.json(products);
});


productRoutes.post("/",(req, res) => {

    const newProduct = {
        id: Date.now(),
        name: req.body.name,
        price: req.body.price
    };
    console.log(newProduct);
    products.push(newProduct);
    res.status(201).json(products);
});



productRoutes.delete("/:id", (req, res) => {

    const id = Number(req.params.id);

    products = products.filter((product) => {
        return product.id !== id;
    });

    res.status(200).json("Product deleted");
});
export default productRoutes;