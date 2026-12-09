package com.example.product.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import com.example.product.model.Product;
import com.example.product.repository.ProductRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/products")
public class ProductController {

    @Autowired
    private ProductRepo repo;

    // Get all products
    @GetMapping
    public List<Product> getAllProducts() {
        return repo.findAll();
    }

    // Add product
    @PostMapping
    public Product addProduct(@RequestBody Product p) {
        return repo.save(p);
    }

    // Get product by ID
    @GetMapping("/{id}")
    public Product getProduct(@PathVariable int id) {
        return repo.findById(id).orElse(null);
    }

    // Update product
    @PutMapping("/{id}")
    public Product updateProduct(@PathVariable int id,
                                 @RequestBody Product p) {
        Product old = repo.findById(id).orElse(null);

        if (old != null) {
            old.setName(p.getName());
            old.setPrice(p.getPrice());
            return repo.save(old);
        }

        return null;
    }

    // Delete product
    @DeleteMapping("/{id}")
    public String deleteProduct(@PathVariable int id) {
        repo.deleteById(id);
        return "Product deleted successfully";
    }
}
