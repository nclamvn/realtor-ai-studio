// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

export async function generatePropertyDescription(propertyData) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/generate-profile`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(propertyData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to generate profile');
    }

    const profile = await response.json();
    return profile;

  } catch (error) {
    console.error('AI Generation Error:', error);

    if (error.message.includes('Failed to fetch')) {
      throw new Error('Không thể kết nối đến server. Vui lòng đảm bảo backend đang chạy.');
    }

    throw new Error(error.message || 'Không thể tạo mô tả. Vui lòng thử lại.');
  }
}
