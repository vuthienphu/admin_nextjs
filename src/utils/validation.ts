// Native validation thay thế cho yup
export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export const validateCategory = (data: any, isUpdate = false): ValidationResult => {
  const errors: Record<string, string> = {};

  if (!data.name || data.name.trim() === '') {
    errors.name = 'Tên danh mục là bắt buộc';
  }

if (data.description && data.description.length > 255) {
    errors.description = 'Mô tả không được vượt quá 255 ký tự';
  }

  if (!isUpdate) {
    if (!data.image) {
      errors.image = 'Ảnh là bắt buộc';
    } else {
      const allowedTypes = ['image/jpeg', 'image/png'];
      const maxSize = 2 * 1024 * 1024;
      if (!allowedTypes.includes(data.image.type)) {
        errors.image = 'Chỉ chấp nhận các định dạng ảnh: JPG, PNG';
      } else if (data.image.size > maxSize) {
        errors.image = 'Kích thước ảnh phải nhỏ hơn 2MB';
      }
    }
  } else if (data.image) {
    // Nếu có chọn ảnh mới khi update thì vẫn kiểm tra định dạng
    const allowedTypes = ['image/jpeg', 'image/png'];
    const maxSize = 2 * 1024 * 1024;
    if (!allowedTypes.includes(data.image.type)) {
      errors.image = 'Chỉ chấp nhận các định dạng ảnh: JPG, PNG';
    } else if (data.image.size > maxSize) {
      errors.image = 'Kích thước ảnh phải nhỏ hơn 2MB';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const validateProduct = (data: any, isUpdate = false): ValidationResult => {
  const errors: Record<string, string> = {};

  if (!data.name || data.name.trim() === '') {
    errors.name = 'Tên sản phẩm là bắt buộc';
  }

  if (data.description && data.description.length > 255) {
    errors.description = 'Mô tả không được vượt quá 255 ký tự';
  }

   if (!data.size) {
   errors.size = 'Vui lòng chọn size';
  }

 if (!data.original_price ||
  data.original_price === undefined ||
  data.original_price === null ||
  isNaN(Number(data.original_price)) ||
  Number(data.original_price) < 0
) {
  errors.original_price = 'Giá phải là một số và lớn hơn hoặc bằng 0';
}

if (!data.discount_percent ||
  data.discount_percent === undefined ||
  data.discount_percent === null ||
  isNaN(Number(data.discount_percent)) ||
  Number(data.discount_percent) < 0 ||
  Number(data.discount_percent) >100
) {
  errors.discount_percent = 'Giảm giá phải là một số và lớn hơn hoặc bằng 0 và nhỏ hơn bằng 100';
}

if (!data.quantity ||
  data.quantity === undefined ||
  data.quantity === null ||
  isNaN(Number(data.quantity)) ||
  Number(data.quantity) < 0
) {
  errors.quantity = 'Số lượng phải là một số và lớn hơn hoặc bằng 0';
}


  if (!data.category_id) {
    errors.category_id = 'Vui lòng chọn danh mục';
  }

  if (!isUpdate) {
    if (!data.image) {
      errors.image = 'Ảnh là bắt buộc';
    } else {
      const allowedTypes = ['image/jpeg', 'image/png'];
      const maxSize = 2 * 1024 * 1024;
      if (!allowedTypes.includes(data.image.type)) {
        errors.image = 'Chỉ chấp nhận các định dạng ảnh: JPG, PNG';
      } else if (data.image.size > maxSize) {
        errors.image = 'Kích thước ảnh phải nhỏ hơn 2MB';
      }
    }
  } else if (data.image) {
    // Nếu có chọn ảnh mới khi update thì vẫn kiểm tra định dạng
    const allowedTypes = ['image/jpeg', 'image/png'];
    const maxSize = 2 * 1024 * 1024;
    if (!allowedTypes.includes(data.image.type)) {
      errors.image = 'Chỉ chấp nhận các định dạng ảnh: JPG, PNG';
    } else if (data.image.size > maxSize) {
      errors.image = 'Kích thước ảnh phải nhỏ hơn 2MB';
    }
  }


  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};