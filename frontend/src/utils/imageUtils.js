import { BASE_URL } from '../constants';

export const addBaseUrl = (imagePath) => {
    if (!imagePath) return '';
    if (imagePath.startsWith('http') || imagePath.startsWith('data:')) {
        return imagePath;
    }
    // If BASE_URL is empty (dev proxy), just return path.
    // If BASE_URL is set (prod), prepend it.
    // Ensure we don't double slash if path starts with / and base ends with /
    // But BASE_URL from constants usually doesn't have trailing slash if standard
    return `${BASE_URL}${imagePath}`;
};
