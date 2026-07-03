const API_BASE_URL = 'http://localhost:5000/api';

/**
 * Trình gọi API chung (Generic API Fetch Wrapper)
 * Hỗ trợ giao tiếp liên thông với NestJS Backend (cổng 5000)
 */
export async function apiRequest<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  // Tự động phân tích JSON từ server NestJS
  let result;
  try {
    result = await response.json();
  } catch (err) {
    throw new Error('Không thể phân tích cú pháp phản hồi từ Server.');
  }

  // Nếu Server trả về mã lỗi (4xx, 5xx)
  if (!response.ok) {
    // NestJS trả về lỗi validation dưới dạng mảng message hoặc chuỗi đơn lẻ
    const errorMessage = Array.isArray(result.message)
      ? result.message[0] // Lấy lỗi validation đầu tiên trong mảng
      : (result.message || 'Đã xảy ra lỗi không xác định.');
    
    throw new Error(errorMessage);
  }

  return result;
}
