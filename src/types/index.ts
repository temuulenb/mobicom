// Common types for the MobicomApp

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface NavigationProps {
  navigation: any;
  route: any;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}
