package com.example.ReactDemo.contoller;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.ReactDemo.ProductService;
import com.example.ReactDemo.model.Product;


@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class HomeController {
	
	@Autowired
    private ProductService productService ;
	

	 @GetMapping("/hello")
	    public String hello() {
	        return "Hello From Spring Boot";
	    }
	 
	 
	   @GetMapping("/employee")
	    public Map<String,Object> employee(){

	        Map<String,Object> map = new HashMap<>();

	        map.put("id",1);
	        map.put("name","Priyanka");
	        map.put("city","Nagpur");

	        return map;
	    }
	   
	    @GetMapping("/hello1")
	    public Map<String,Object> employee1(){

	        Map<String,Object> map = new HashMap<>();

	        map.put("id",1);
	        map.put("name","Rahul");
	       

	        return map;
	    }
	    
	    @PostMapping("/save")
	    public String saveProduct(
	            @RequestParam("title") String title,
	            @RequestParam("description") String description,
	            @RequestParam("image") MultipartFile image,@RequestParam("tagline") String tagline) throws IOException {

	        // Upload folder
	    	String uploadDir = "ayucare-frontend/ayucare-frontend/public/images/";

	        File folder = new File(uploadDir);
	        if (!folder.exists()) {
	            folder.mkdirs();
	        }

	        // Image name
	        String fileName = System.currentTimeMillis() + "_" + image.getOriginalFilename();

	        // Save image
	        Path path = Paths.get(uploadDir + fileName);
	        Files.copy(image.getInputStream(), path);

	        // Save data in database
	        Product product = new Product();
	        product.setTitle(title);
	        product.setDescription(description);
	        product.setImageName(fileName);
	        product.setTagline(tagline);
	        

	        productService.saveProductData(product);

	        return "Product Saved Successfully";
	    }    
	    
	    @GetMapping("/all")
	    public List<Product> getAllProducts() {

	        return productService.findAllProduct();

	    }
	    
	    
	 // 🔵 UPDATE PRODUCT
	    @PutMapping("/update/{id}")
	    public ResponseEntity<?> updateProduct(
	            @PathVariable Long id,
	            @RequestParam("title") String title,
	            @RequestParam("tagline") String tagline,
	            @RequestParam("description") String description,
	            @RequestParam(value = "image", required = false) MultipartFile image
	    ) {
	        try {
	            Product product = productService.updateProduct(id, title, tagline, description, image);
	            return ResponseEntity.ok(product);

	        } catch (Exception e) {
	            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
	                    .body("Error updating product");
	        }
	    }
	    
	    
	    @DeleteMapping("/delete/{id}")
	    public ResponseEntity<?> deleteProduct(@PathVariable Long id) {

	        try {

	            productService.deleteProduct(id);

	            return ResponseEntity.ok("Product Deleted Successfully");

	        } catch (Exception e) {

	            e.printStackTrace();

	            return ResponseEntity.badRequest().body("Delete Failed");
	        }

  }
}
