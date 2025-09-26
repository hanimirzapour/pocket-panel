export interface User {
  firstname: string;
  lastname: string;
  gender: number;
  title: string;
  email: string;
  pic: string;
  role: string;
  nationalCode: string;
  phoneNumber: string;
}

export interface UserResponse {
  status: boolean;
  data: {
    message: string;
    user: User;
  };
}
