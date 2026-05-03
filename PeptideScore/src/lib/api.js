const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        "Content-Type": "application/json",
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || `HTTP ${response.status}: API request failed`
        );
      }

      return data;
    } catch (error) {
      if (error.name === "TypeError" && error.message.includes("fetch")) {
        throw new Error("Cannot connect to backend server. Is it running?");
      }
      throw error;
    }
  }

  // Get all products
  async getProducts() {
    try {
      const response = await this.request("/products");
      return response;
    } catch (error) {
      console.error("Error fetching products:", error);
      throw error;
    }
  }

  // Get products with vendor ratings for landing page
  async getProductsWithVendorRatings(limit = 6) {
    try {
      const response = await this.request(
        `/products/with-vendor-ratings?limit=${limit}`
      );
      return response;
    } catch (error) {
      console.error("Error fetching products with vendor ratings:", error);
      throw error;
    }
  }

  // Get all vendors
  async getVendors() {
    try {
      const response = await this.request(`/vendors`);
      return response;
    } catch (error) {
      console.error("Error fetching vendors:", error);
      throw error;
    }
  }
  // Get only vendors
  async getVendorList() {
    try {
      const response = await this.request(`/vendors/vendorlist`);
      return response;
    } catch (error) {
      console.error("Error fetching vendors:", error);
      throw error;
    }
  }
  //GET all vendors-products
  async getProductsWithVendors(page = 1, limit) {
    try {
      const response = await this.request(
        `/vendors/home/products?page=${page}&limit=${limit}`
      );
      return response;
    } catch (error) {
      console.error("Error fetching vendors:", error);
      throw error;
    }
  }
  //GET ALL-PRODUCTS-VENDORS associated
  async getProductsWithVendors() {
    try {
      const response = await this.request(
        `/score-products/all-products-associated`
      );
      return response;
    } catch (error) {
      console.error("Error fetching vendors:", error);
      throw error;
    }
  }
  //GET PRODUCTS-VENDORS associated by ID
  async getProductsWithVendorsById(slug) {
    try {
      const response = await this.request(
        `/score-products/product-associated/${slug}`
      );
      return response;
    } catch (error) {
      console.error("Error fetching vendors:", error);
      throw error;
    }
  }
  // Get  vendors by name || id
  async getVendorByVendorName(vendorName) {
    try {
      const cleanVendorName = vendorName.replace(/reviews/gi, "").trim();
      const response = await this.request(`/vendors/${cleanVendorName}`);
      return response;
    } catch (error) {
      console.error("Error fetching vendors: ", error);
      throw error;
    }
  }

  // Get all product tests
  async getProductTests() {
    try {
      const response = await this.request("/product-tests");
      return response;
    } catch (error) {
      console.error("Error fetching product tests:", error);
      throw error;
    }
  }

  // Get recent product tests
  async getRecentProductTests(limit = 10) {
    try {
      const response = await this.request(
        `/product-tests/recent?limit=${limit}`
      );
      return response;
    } catch (error) {
      console.error("Error fetching recent product tests:", error);
      throw error;
    }
  }

  // Get product tests by product name
  async getProductTestsByProduct(productName) {
    try {
      const response = await this.request(
        `/product-tests/product/${encodeURIComponent(productName)}`
      );
      return response;
    } catch (error) {
      console.error("Error fetching product tests by product:", error);
      throw error;
    }
  }
  async getProductTestsByProductAndVendor(vendorName, productName) {
    try {
      const response = await this.request(
        `/product-tests/result/${vendorName}/${productName}`
      );
      return response;
    } catch (error) {
      console.error("Error fetching product tests by product:", error);
      throw error;
    }
  }

  // Get product tests by vendor name
  async getProductTestsByVendor(vendorName) {
    try {
      const response = await this.request(
        `/product-tests/vendor/${encodeURIComponent(vendorName)}`
      );
      return response;
    } catch (error) {
      console.error("Error fetching product tests by vendor:", error);
      throw error;
    }
  }

  // Get blogs
  async getHomeBlogs() {
    try {
      const response = await this.request("/blogs/home-blogs");
      return response;
    } catch (error) {
      console.error("Error fetching blogs: ", error);
      throw error;
    }
  }
  // Get blog by slug
  async getBlogBySlug(slug) {
    try {
      const response = await this.request(`/blogs/${slug}`);
      return response;
    } catch (error) {
      console.error("Error fetching blogs: ", error);
      throw error;
    }
  }
  // Get blog by slug
  async getRelatedPosts(slug, limit = 3) {
    try {
      if (!slug || typeof slug !== "string") {
        throw new Error("Slug parameter is required and must be a string");
      }

      if (limit && (isNaN(limit) || limit < 1)) {
        throw new Error("Limit must be a positive number");
      }

      const response = await this.request(
        `/blogs/related-blogs/?slug=${slug}&limit=${limit}`
      );

      return response;
    } catch (error) {
      console.error("Error fetching related posts: ", error);
      throw error;
    }
  }

  // get all reviews for a vendor
  async getAllReviews(id) {
    try {
      const response = await this.request(`/reviews/vendor/${id}`);
      return response;
    } catch (error) {
      if (error.message.includes("No reviews found for this vendor")) {
        return [];
      }
      if (error.message.includes("HTTP 404")) {
        return [];
      }

      console.error("Error fetching reviews: ", error);
      throw error;
    }
  }
  //Claim profile
  async claimProfile(payload) {
    const options = {
      method: "POST",
      body: JSON.stringify(payload),
    };

    try {
      const response = await this.request(`/vendors/claim`, options);
      return response;
    } catch (error) {
      console.error("Error fetching reviews: ", error);
      throw error;
    }
  }
  //create vendor
  async addVendor(domain) {
    try {
      const response = await this.request(`/scrape/?url=${domain}`);
      return response;
    } catch (error) {
      console.error("Error fetching data: ", error);
      throw error;
    }
  }
  // Create comment vendors
  async createReview(payload) {
    const options = {
      method: "POST",

      body: JSON.stringify(payload),
    };
    try {
      const response = await this.request(`/reviews/create`, options);
      return response;
    } catch (error) {
      console.error("Error fetching reviews: ", error);
      throw error;
    }
  }
  // Create comment blog
  async createCommentBlog(payload) {
    const options = {
      method: "POST",

      body: JSON.stringify(payload),
    };
    try {
      const response = await this.request(`/reviews/blog-comment`, options);
      return response;
    } catch (error) {
      console.error("Error fetching reviews: ", error);
      throw error;
    }
  }
  async incrementBlogViews(slug) {
    try {
      const response = await this.request(`/blogs/like-up/${slug}`);
      return response;
    } catch (error) {
      console.error("Error fetching reviews: ", error);
      throw error;
    }
  }

  //Content
  //about page

  async getAboutPage() {
    try {
      const response = await this.request(`/about`);
      return response;
    } catch (error) {
      console.error("Error fetching reviews: ", error);
      throw error;
    }
  }

  async getCounts() {
    try {
      const response = await this.request(`/counts`);
      return response;
    } catch (error) {
      console.error("Error fetching counts: ", error);
      throw error;
    }
  }
  //Home page

  async getHomePage() {
    try {
      const response = await this.request(`/home`);
      return response;
    } catch (error) {
      console.error("Error fetching home page: ", error);
      throw error;
    }
  }
  //Features page

  async getFeaturesPage() {
    try {
      const response = await this.request(`/features`);
      return response;
    } catch (error) {
      console.error("Error fetching features page: ", error);
      throw error;
    }
  }
  //Peptide page
  async getPeptidePage() {
    try {
      const response = await this.request(`/what-is-peptide`);
      return response;
    } catch (error) {
      console.error("Error fetching peptide page: ", error);
      throw error;
    }
  }
  //IA Data & User page
  async getAIDataPage() {
    try {
      const response = await this.request(`/ai-and-data-use`);
      return response;
    } catch (error) {
      console.error("Error fetching IA & Data User page: ", error);
      throw error;
    }
  }
  //FAQ page
  async getFAQPage() {
    try {
      const response = await this.request(`/faq`);
      return response;
    } catch (error) {
      console.error("Error fetching FAQ page: ", error);
      throw error;
    }
  }
  //SCORE
  async getScoreVendorProducts(slug) {
    try {
      const response = await this.request(`/score-products/${slug}`);
      return response;
    } catch (error) {
      console.error("Error fetching reviews: ", error);
      throw error;
    }
  }
  //Send form
  async sendContactData(payload) {
    const options = {
      method: "POST",
      body: JSON.stringify(payload),
    };
    try {
      const response = await this.request(`/contact/create`, options);
      return response;
    } catch (error) {
      console.error("Error creating contact request: ", error);
      throw error;
    }
  }
}

const apiService = new ApiService();
export default apiService;
