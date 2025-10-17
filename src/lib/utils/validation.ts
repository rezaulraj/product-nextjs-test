export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export const productValidation = {
  validateName(name: string): string | null {
    if (!name.trim()) {
      return "Product name is required";
    }
    if (name.length < 2) {
      return "Product name must be at least 2 characters long";
    }
    if (name.length > 100) {
      return "Product name must be less than 100 characters";
    }
    return null;
  },

  validateDescription(description: string): string | null {
    if (!description.trim()) {
      return "Description is required";
    }
    if (description.length < 10) {
      return "Description must be at least 10 characters long";
    }
    if (description.length > 1000) {
      return "Description must be less than 1000 characters";
    }
    return null;
  },

  validatePrice(price: number): string | null {
    if (price === undefined || price === null) {
      return "Price is required";
    }
    if (price <= 0) {
      return "Price must be greater than 0";
    }
    if (price > 1000000) {
      return "Price must be less than 1,000,000";
    }
    return null;
  },

  validateCategoryId(categoryId: string): string | null {
    if (!categoryId) {
      return "Category is required";
    }
    return null;
  },

  validateImages(images: string[]): string | null {
    if (images.length === 0) {
      return "At least one image is required";
    }

    for (const image of images) {
      if (!image.trim()) {
        return "Image URL cannot be empty";
      }
      try {
        new URL(image);
      } catch {
        return "Please enter a valid URL for each image";
      }
    }
    return null;
  },

  validateProduct(formData: any): ValidationResult {
    const errors: Record<string, string> = {};

    const nameError = this.validateName(formData.name);
    if (nameError) errors.name = nameError;

    const descriptionError = this.validateDescription(formData.description);
    if (descriptionError) errors.description = descriptionError;

    const priceError = this.validatePrice(formData.price);
    if (priceError) errors.price = priceError;

    const categoryError = this.validateCategoryId(formData.categoryId);
    if (categoryError) errors.categoryId = categoryError;

    const imagesError = this.validateImages(
      formData.images.filter((img: string) => img.trim())
    );
    if (imagesError) errors.images = imagesError;

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },
};

export const authValidation = {
  validateEmail(email: string): string | null {
    if (!email.trim()) {
      return "Email is required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return "Please enter a valid email address";
    }

    return null;
  },
};

export const searchValidation = {
  validateSearchQuery(query: string): string | null {
    if (query.length > 100) {
      return "Search query must be less than 100 characters";
    }

    const dangerousPatterns = /[\;\\\'\"\-\-]/;
    if (dangerousPatterns.test(query)) {
      return "Invalid characters in search query";
    }

    return null;
  },
};
