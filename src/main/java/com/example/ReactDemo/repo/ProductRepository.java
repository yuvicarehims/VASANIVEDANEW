package com.example.ReactDemo.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.ReactDemo.model.Product;

public interface ProductRepository extends JpaRepository<Product, Long>{

}
