const express = require('express');
const app = express();


app.use(express.json());


const port = 4000;

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
});

const products = [];

app.post('/api/products',(req,res) =>{
    const{name,price,category,description,stock,currency,DOP,tag} = req.body;
    if(!name || !price) {
        return res.status(400).json({ error: 'name and price is require'});
    }
    else{ 
        const newProducts= {name,price,category,description,stock,currency,DOP,tag};
        products.push(newProducts);
        res.status(201).json(newProducts);
    }s
});

app.get('/api/products',(req,res) =>{
    res.json(products);
}); 

app.get('/api/products/:id', (req, res) => {
    const productId = req.params.id;
    const product = products.find(p => String(p.id) === String(productId));
    if (!product) {
        return res.status(404).json({ message: `Product with ID ${productId} not found` });
    }
    res.status(200).json(product);
});


app.delete('/api/products', (req, res) => {
    const productId = parseInt(req.params.products);
    if (!products ) {
        return res.status(404).json({ message: "Product not found" });
    }
    else{
       products.splice(products);
       res.status(200).json({message:"Product deleted successfully"});
    }
});
