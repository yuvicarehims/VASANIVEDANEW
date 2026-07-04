package com.example.ReactDemo;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.example.ReactDemo.model.Product;
import com.example.ReactDemo.repo.ProductRepository;

@Service
public class ProductService {
	
	@Autowired
	private ProductRepository repo;

	public void saveProductData(Product product) {
		repo.save(product);
		
	}

	public List<Product> findAllProduct() {
		
		return repo.findAll();
	}
	
	public Product updateProduct(Long id, String title, String tagline, String description, MultipartFile image) throws Exception {

        Product p = repo.findById(id).orElseThrow();

        p.setTitle(title);
        p.setTagline(tagline);
        p.setDescription(description);

        // 🟡 IMAGE UPDATE (optional)
        if (image != null && !image.isEmpty()) {

            String uploadDir = "ayucare-frontend/ayucare-frontend/public/images/";

            File folder = new File(uploadDir);
            if (!folder.exists()) {
                folder.mkdirs();
            }

            String fileName = System.currentTimeMillis() + "_" + image.getOriginalFilename();

            Path path = Paths.get(uploadDir + fileName);
            Files.copy(image.getInputStream(), path);

            // 🔥 update DB image name
            p.setImageName(fileName);
        }

        return repo.save(p);
    }
	
	public void deleteProduct(Long id) throws IOException {

	    Product product = repo.findById(id)
	            .orElseThrow(() -> new RuntimeException("Product Not Found"));

	    String uploadDir = "ayucare-frontend/ayucare-frontend/public/images/";

	    File file = new File(uploadDir + product.getImageName());

	    if (file.exists()) {
	        file.delete();
	    }

	    repo.delete(product);
	}

}
