"use client";

import Header from "@/components/Navbar";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import Swal from "sweetalert2";

const Page = () => {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
  });

  const [image, setImage] = useState(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // Handle text input
  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  // Upload product data to Supabase
  const handleUpload = async () => {
    if (!product.name || !product.price || !image) {
      Swal.fire("Missing Fields", "Please fill all required fields!", "warning");
      return;
    }

    setLoading(true);

    try {
      let imageUrl = null;
      let fileUrl = null;

      // Upload image
      if (image) {
        const { data: imgData, error: imgError } = await supabase.storage
          .from("uploads")
          .upload(`images/${Date.now()}_${image.name}`, image);

        if (imgError) throw imgError;
        const { data: imgPublic } = supabase.storage
          .from("uploads")
          .getPublicUrl(imgData.path);
        imageUrl = imgPublic.publicUrl;
      }

      // Upload file
      if (file) {
        const { data: fileData, error: fileError } = await supabase.storage
          .from("uploads")
          .upload(`files/${Date.now()}_${file.name}`, file);

        if (fileError) throw fileError;
        const { data: filePublic } = supabase.storage
          .from("uploads")
          .getPublicUrl(fileData.path);
        fileUrl = filePublic.publicUrl;
      }

      // Insert record into Supabase table
      const { error: insertError } = await supabase
        .from("products")
        .insert([
          {
            name: product.name,
            price: product.price,
            description: product.description,
            image_url: imageUrl,
            file_url: fileUrl,
          },
        ]);

      if (insertError) throw insertError;

      Swal.fire({
        icon: "success",
        title: "Product Uploaded Successfully!",
        showConfirmButton: false,
        timer: 1500,
      });

      // Reset form
      setProduct({ name: "", price: "", description: "" });
      setImage(null);
      setFile(null);
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-3xl mx-auto mt-10 bg-white p-8 shadow-lg rounded-2xl">
        <h1 className="text-2xl font-semibold text-center text-gray-800 mb-8">
          🛍️ Add Product
        </h1>

        {/* Product Name */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Product Name
          </label>
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            placeholder="Enter product name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none"
          />
        </div>

        {/* Product Price */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Product Price
          </label>
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            placeholder="Enter product price"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none"
          />
        </div>

        {/* Product Description */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Product Description
          </label>
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
            placeholder="Enter product description"
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none resize-none"
          ></textarea>
        </div>

        {/* Image & File Upload Side by Side */}
        <div className="flex flex-col md:flex-row gap-6 mb-8">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="w-full text-gray-700 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload File
            </label>
            <input
              type="file"
              accept=".pdf,.doc,.docx,.xls,.xlsx"
              onChange={(e) => setFile(e.target.files[0])}
              className="w-full text-gray-700 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button
            disabled={loading}
            onClick={handleUpload}
            className="px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg shadow-md transition-transform duration-200 hover:scale-105 disabled:opacity-50"
          >
            {loading ? "Uploading..." : "Submit Product"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Page;
