import { useState, useEffect } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";



/*export default function UploadImage() {

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [description, setDescription] = useState("");
  const [title, setTitle] = useState("");

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleUpload = () => {
    if (!image) {
      alert("Please select an image");
      return;
    }

    console.log("Product Title :", title);
    console.log("Product Description :", description);
    console.log("Image :", image);

    // Yaha Spring Boot API call karenge

    alert("Image Ready For Upload");
  };

  return (
    <div
      style={{
        width: "600px",
        margin: "40px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)"
      }}
    >
      <h2>Upload Image</h2>

      <label><b>Product Title</b></label>
      <br />

      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter Product Title"
        style={{
          width: "100%",
          padding: "10px",
          marginTop: "5px",
          marginBottom: "15px"
        }}
      />

      <label><b>Product Description</b></label>
      <br />

	  <CKEditor
	    editor={ClassicEditor}
	    data={description}
	    onReady={(editor) => {
	      editor.editing.view.change((writer) => {
	        writer.setStyle(
	          "min-height",
	          "300px",
	          editor.editing.view.document.getRoot()
	        );
	      });
	    }}
	    onChange={(event, editor) => {
	      setDescription(editor.getData());
	    }}
	  />

      <label><b>Select Image</b></label>
      <br />

      <input
        type="file"
        accept="image"
        onChange={handleImage}
      />

      <br />
      <br />

      {preview && (
        <img
          src={preview}
          alt="Preview"
          style={{
            width: "250px",
            borderRadius: "8px"
          }}
        />
      )}

      <br />
      <br />

      <button onClick={handleUpload}>
        Upload
      </button>
    </div>
  );
}*/

export default function UploadImage() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [tagline, setTagline] = useState("");
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);
 
  
  const editProduct = (product) => {
     setEditId(product.id);

     setTitle(product.title);
     setTagline(product.tagline);
     setDescription(product.description);

     setPreview(`http://localhost:5173/images/${product.imageName}`);
     setImage(null);
	  window.scrollTo({ top: 0, behavior: "smooth" });
   };
  
   // ✔ MUST BE HERE (inside component, outside useEffect)
     const loadProducts = async () => {
       try {
         const res = await fetch("http://localhost:8080/api/all");
         const data = await res.json();
         setProducts(data);
       } catch (error) {
         console.log(error);
       }
     };

     // ✔ run on page load
     useEffect(() => {
       loadProducts();
     }, []);

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };  
  
  const handleUpload = async () => {

    if (!title) {
      alert("Please enter product title");
      return;
    }

    if (!description) {
      alert("Please enter product description");
      return;
    }

	if (editId && !preview && !image) {
	  alert("Please select an image.");
	  return;
	}

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("image", image);
	formData.append("tagline", tagline);

    try {

		let response;

		    // 🔥 IF EDIT MODE
		    if (editId) {
		      response = await fetch(`http://localhost:8080/api/update/${editId}`, {
		        method: "PUT",
		        body: formData
		      });

		    } else {
		      // 🟢 SAVE MODE
		      response = await fetch("http://localhost:8080/api/save", {
		        method: "POST",
		        body: formData
		      });
		    }

		    if (!response.ok) {
		      throw new Error("Request Failed");
		    }
			loadProducts();
		    alert(editId ? "Product Updated Successfully" : "Product Saved Successfully");
			
			

      // Reset Form
      setTitle("");
      setDescription("");
      setImage(null);
      setPreview("");
	  setTagline("");
	  setEditId(null);

    } catch (error) {
      console.error(error);
      alert("Error while saving");
    }

  };
  
  
  
  const deleteProduct = async (id) => {

    const confirmDelete = window.confirm("Are you sure you want to delete this product?");

    if (!confirmDelete) {
      return;
    }

    try {

      const response = await fetch(`http://localhost:8080/api/delete/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Delete Failed");
      }

      alert("Product Deleted Successfully");

      // List refresh
      loadProducts();

    } catch (error) {
      console.log(error);
      alert("Error deleting product");
    }
  };

  return (
	<div
	   style={{
	     minHeight: "100vh",
	     backgroundColor: "#f0fdf4",
	     padding: "40px 0"
	   }}
	 >
	   <div
	     style={{
	       width: "600px",
	       margin: "0 auto",
	       padding: "30px",
	       backgroundColor: "#ffffff",
	       border: "1px solid #d1fae5",
	       borderRadius: "16px",
	       boxShadow: "0 8px 20px rgba(6,95,70,0.12)"
	     }}
	   >

	   <h2
	     style={{
	       color: "#065f46",
	       textAlign: "center",
	       fontSize: "2rem",
	       fontWeight: "700",
	       marginBottom: "8px"
	     }}
	   >
	     Upload Image
	   </h2>

	   <p
	     style={{
	       textAlign: "center",
	       color: "#6b7280",
	       marginBottom: "25px"
	     }}
	   >
	     Add a new product with description and image.
	   </p>

	   <label
	     style={{
	       color: "#065f46",
	       fontWeight: "600"
	     }}
	   >
	     Product Title
	   </label>
      <br />

	  <input
	    type="text"
	    value={title}
	    onChange={(e) => setTitle(e.target.value)}
	    placeholder="Enter Product Title"
	    style={{
	      width: "100%",
	      padding: "12px",
	      marginTop: "8px",
	      marginBottom: "20px",
	      border: "1px solid #d1d5db",
	      borderRadius: "8px",
	      fontSize: "15px",
	      outline: "none",
	      boxSizing: "border-box"
	    }}
	  />
      
	  <div style={{ marginBottom: "20px" }}>
	    <label
	      style={{
	        display: "block",
	        fontWeight: "600",
	        marginBottom: "8px"
	      }}
	    >
	      Product Tagline
	    </label>

	    <textarea
	      value={tagline}
	      onChange={(e) => setTagline(e.target.value)}
	      placeholder="Enter product tagline..."
	      rows={3}
	      style={{
	        width: "100%",
	        padding: "12px",
	        border: "1px solid #d1d5db",
	        borderRadius: "8px",
	        fontSize: "14px",
	        resize: "vertical",
	        outline: "none"
	      }}
	    />
	  </div>

	  <br />

	  
	  <label
	    style={{
	      color: "#065f46",
	      fontWeight: "600"
	    }}
	  >
	    Product Description
	  </label>
	  
      <br />

	  <div
	    style={{
	      marginTop: "8px",
	      marginBottom: "20px",
	      border: "1px solid #d1fae5",
	      borderRadius: "8px",
	      overflow: "hidden",
	      boxShadow: "0 2px 8px rgba(6,95,70,0.08)"
	    }}
	  >
	  <CKEditor
	    editor={ClassicEditor}
	    data={description}
	    onReady={(editor) => {
	      editor.editing.view.change((writer) => {
	        writer.setStyle(
	          "min-height",
	          "300px",
	          editor.editing.view.document.getRoot()
	        );
	      });
	    }}
	    onChange={(event, editor) => {
	      setDescription(editor.getData());
	    }}
	  />
	  </div>
      <br />

	  <label
	    style={{
	      color: "#065f46",
	      fontWeight: "600"
	    }}
	  >
	    Select Image
	  </label>

	  <br /><br />

	  <label
	    htmlFor="imageUpload"
	    style={{
	      display: "inline-block",
	      padding: "12px 20px",
	      backgroundColor: "#065f46",
	      color: "#fff",
	      borderRadius: "8px",
	      cursor: "pointer",
	      fontWeight: "600"
	    }}
	  >
	    📁 Choose Image
	  </label>

	  <input
	    id="imageUpload"
	    type="file"
	    accept="image/*"
	    onChange={handleImage}
	    style={{ display: "none" }}
	  />
	  
	  {/* 👇 YAHAN DALO */}
	  {image && (
	    <p
	      style={{
	        marginTop: "10px",
	        color: "#6b7280",
	        fontSize: "14px"
	      }}
	    >
	      Selected File: <b>{image.name}</b>
	    </p>
	  )}

      <br /><br />
	  {/* 👇 Image Preview */}
	  {preview && (
	    <div
	      style={{
	        position: "relative",
	        width: "250px",
	        margin: "20px auto"
	      }}
	    >
	      <img
	        src={preview}
	        alt="Preview"
	        style={{
	          width: "100%",
	          borderRadius: "12px",
	          border: "2px solid #d1fae5",
	          boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
	        }}
	      />

		  <button
		    type="button"
		    onClick={() => {
		      setImage(null);
		      setPreview("");
		    }}
			style={{
			  position: "absolute",
			  top: "8px",
			  right: "8px",
			  width: "30px",
			  height: "30px",
			  borderRadius: "50%",
			  border: "1px solid #ddd",
			  backgroundColor: "#fff",
			  color: "#000",
			  fontSize: "18px",
			  fontWeight: "bold",
			  cursor: "pointer",
			  display: "flex",
			  alignItems: "center",
			  justifyContent: "center",
			  boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
			  zIndex: 100,
			  transition: "0.3s"
			}}
		    onMouseEnter={(e) => {
		      e.target.style.backgroundColor = "#000";
		    }}
		    onMouseLeave={(e) => {
		      e.target.style.backgroundColor = "rgba(0,0,0,0.75)";
		    }}
		  >
		    ×
		  </button>
	    </div>
	  )}

      <br /><br />

	  <button
	    onClick={handleUpload}
	    style={{
	      width: "100%",
	      padding: "14px",
	      marginTop: "10px",
	      backgroundColor: "#065f46",
	      color: "#ffffff",
	      border: "none",
	      borderRadius: "8px",
	      fontSize: "16px",
	      fontWeight: "600",
	      cursor: "pointer"
	    }}
	  >
	    {editId ? "Update Product" : "Upload Product"}
	  </button>

    </div>
	
	{/* 👇 Product List */}
	<div style={{ width: "900px", margin: "40px auto" }}>

	  <h2 style={{ marginBottom: "20px" }}>All Products</h2>

	  {products.length === 0 ? (
	    <p>No products found</p>
	  ) : (

	    products.map((p) => (

	      <div
	        key={p.id}
	        style={{
	          display: "flex",
	          gap: "20px",
	          padding: "20px",
	          border: "1px solid #ddd",
	          borderRadius: "12px",
	          marginBottom: "15px",
	          background: "#fff",
	          boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
	        }}
	      >

	        {/* IMAGE */}
	        <img
	          src={`${import.meta.env.BASE_URL}images/${p.imageName}`}
	          alt={p.title}
	          style={{
	            width: "120px",
	            height: "120px",
	            objectFit: "cover",
	            borderRadius: "10px"
	          }}
	        />

	        {/* DETAILS */}
	        <div style={{ flex: 1 }}>

	          <h3 style={{ margin: "0 0 5px 0" }}>
	            {p.title}
	          </h3>

	          <p style={{ margin: "0 0 10px 0", color: "#555" }}>
	            {p.tagline}
	          </p>

	          <div
	            style={{ fontSize: "14px", color: "#333" }}
	            dangerouslySetInnerHTML={{ __html: p.description }}
	          />

	        </div>

	        {/* ACTION BUTTONS */}
	        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>

	          <button
	            onClick={() => editProduct(p)}
	            style={{
	              padding: "6px 12px",
	              background: "#2563eb",
	              color: "#fff",
	              border: "none",
	              borderRadius: "6px",
	              cursor: "pointer"
	            }}
	          >
	            Edit
	          </button>

	          <button
	            onClick={() => deleteProduct(p.id)}
	            style={{
	              padding: "6px 12px",
	              background: "#dc2626",
	              color: "#fff",
	              border: "none",
	              borderRadius: "6px",
	              cursor: "pointer"
	            }}
	          >
	            Delete
	          </button>

	        </div>
	    </div>

	    ))

	  )}

	</div>

</div>	

  );
}