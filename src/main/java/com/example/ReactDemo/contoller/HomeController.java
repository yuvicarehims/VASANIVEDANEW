package com.example.ReactDemo.contoller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class HomeController {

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

}
