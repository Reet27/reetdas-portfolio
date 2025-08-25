import axios from 'axios';

// Create axios instance with default config
const api = axios.create({
  baseURL: process.env.NODE_ENV === 'production' ? '/api' : 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error('API Response Error:', {
      status: error.response?.status,
      message: error.response?.data?.message || error.message,
      url: error.config?.url
    });

    // Handle different error scenarios
    if (error.response?.status === 429) {
      throw new Error('Too many requests. Please try again in a few minutes.');
    } else if (error.response?.status >= 500) {
      throw new Error('Server error. Please try again later.');
    } else if (error.code === 'ECONNABORTED') {
      throw new Error('Request timeout. Please check your connection.');
    } else if (!error.response) {
      throw new Error('Network error. Please check your internet connection.');
    }

    return Promise.reject(error);
  }
);

// Health check
export const checkHealth = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    throw new Error('Failed to check server health');
  }
};

// Submit contact form
export const submitContactForm = async (formData) => {
  try {
    // Validate form data
    if (!formData.name || !formData.email || !formData.message) {
      throw new Error('Please fill in all required fields');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      throw new Error('Please enter a valid email address');
    }

    if (formData.message.length < 10) {
      throw new Error('Message must be at least 10 characters long');
    }

    const response = await api.post('/contact', {
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      subject: formData.subject?.trim() || 'Portfolio Contact',
      message: formData.message.trim()
    });

    return response.data;
  } catch (error) {
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    } else if (error.response?.data?.errors?.length > 0) {
      throw new Error(error.response.data.errors[0].msg);
    } else {
      throw error;
    }
  }
};

// Download resume
export const downloadResume = () => {
  const link = document.createElement('a');
  link.href = process.env.NODE_ENV === 'production' 
    ? '/api/resume' 
    : 'http://localhost:5000/api/resume';
  link.download = 'Reet_Das_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export default api;
